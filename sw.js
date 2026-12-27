/** 🛰️ Serves every page from the build it was loaded with: one cache per build, so a redeploy never mixes old and new modules. */
const PREFIX = "procedural-site";
const META = `${PREFIX}-meta`;
const LISTING = "%F0%9F%94%A3%EF%B8%8Fsite.json";
const CONTENT_NAMED = [/\.[0-9a-f]{16}\.core\d*\.wasm\.gz\.bin$/, /\/assets\/[^/]+-[A-Za-z0-9_-]{8}\.(?:js|css|wasm|woff2)$/];

const scope = () => new URL(self.registration.scope);
const address = (path) => new URL(path, scope()).href;
const pinAddress = (client) => address(`__pin/${client}`);
const contentNamed = (url) => CONTENT_NAMED.some((pattern) => pattern.test(decodeURIComponent(new URL(url).pathname)));
const quietly = (promise) => promise.catch(() => undefined);

const buildId = async (text) => {
  const listed = JSON.parse(text).build;
  if (listed) return listed;
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(digest).slice(0, 8)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
};

const serverListing = async () => {
  const response = await fetch(address(LISTING), { cache: "no-cache" });
  if (!response.ok) throw new Error(`${response.status}`);
  const text = await response.text();
  return { text, build: await buildId(text) };
};

const readMeta = async (url) => (await (await caches.open(META)).match(url))?.text();
const writeMeta = async (url, value) => (await caches.open(META)).put(url, new Response(value));
const pinned = async (client) => (client && (await readMeta(pinAddress(client)))) || readMeta(address("__current"));

/** 🧹️ Drops the caches no open page and not the latest build uses, keeping the unchanged content-named files for the latest one. */
const sweep = async () => {
  const meta = await caches.open(META);
  const current = await readMeta(address("__current"));
  const clients = new Set((await self.clients.matchAll({ includeUncontrolled: true, type: "all" })).map((client) => client.id));
  const used = new Set([current]);
  for (const request of await meta.keys()) {
    const client = /\/__pin\/([^/]+)$/.exec(request.url)?.[1];
    if (!client) continue;
    if (clients.has(client)) used.add(await (await meta.match(request)).text());
    else await meta.delete(request);
  }
  const keep = current ? await caches.open(`${PREFIX}:${current}`) : undefined;
  for (const name of await caches.keys()) {
    if (!name.startsWith(`${PREFIX}:`) || used.has(name.slice(PREFIX.length + 1))) continue;
    if (keep) {
      const listed = await keep.match(address(LISTING));
      const wanted = new Set(listed ? (await listed.json()).files.map((file) => address(file.path.split("/").map(encodeURIComponent).join("/"))) : []);
      const old = await caches.open(name);
      for (const request of await old.keys()) if (wanted.has(request.url) && contentNamed(request.url) && !(await keep.match(request))) await quietly(keep.put(request, await old.match(request)));
    }
    await caches.delete(name);
  }
};

const adopt = async (client, build, listing, latest) => {
  const cache = await caches.open(`${PREFIX}:${build}`);
  if (listing) await quietly(cache.put(address(LISTING), new Response(listing, { headers: { "content-type": "application/json" } })));
  if (client) await writeMeta(pinAddress(client), build);
  if (latest) await writeMeta(address("__current"), build);
  await quietly(sweep());
};

const navigate = async (event) => {
  const page = address("index.html");
  try {
    const [response, listing] = await Promise.all([fetch(event.request.url, { cache: "no-cache" }), quietly(serverListing())]);
    if (response.ok && listing) {
      const copy = response.clone();
      event.waitUntil(quietly(caches.open(`${PREFIX}:${listing.build}`).then((cache) => cache.put(page, copy)).then(() => adopt(event.resultingClientId, listing.build, listing.text, true))));
    }
    return response;
  } catch (error) {
    const build = await readMeta(address("__current"));
    const held = build && (await (await caches.open(`${PREFIX}:${build}`)).match(page));
    if (!held) throw error;
    if (event.resultingClientId) await quietly(writeMeta(pinAddress(event.resultingClientId), build));
    return held;
  }
};

const outdate = async (build) => {
  for (const client of await self.clients.matchAll({ type: "window" })) if ((await pinned(client.id)) === build) client.postMessage({ type: "outdated" });
};

const listingOf = async (event) => {
  try {
    return await fetch(event.request);
  } catch (error) {
    const build = await pinned(event.clientId);
    const held = build && (await (await caches.open(`${PREFIX}:${build}`)).match(address(LISTING)));
    if (!held) throw error;
    return held;
  }
};

const serve = async (event) => {
  const { request } = event;
  const build = await pinned(event.clientId);
  if (!build) return fetch(request);
  if (event.resultingClientId) await writeMeta(pinAddress(event.resultingClientId), build);
  const cache = await caches.open(`${PREFIX}:${build}`);
  const head = request.method === "HEAD";
  const wanted = head ? request.url : request;
  const held = (await cache.match(wanted, { ignoreSearch: true, ignoreVary: true })) ?? (contentNamed(request.url) ? await caches.match(wanted, { ignoreSearch: true, ignoreVary: true }) : undefined);
  if (held) return head ? new Response(null, { status: held.status, headers: held.headers }) : held;
  const response = await fetch(request);
  if (head || request.headers.has("x-semio-download") || (response.status !== 200 && response.status !== 404)) return response;
  const listing = response.status === 200 && contentNamed(request.url) ? undefined : await quietly(serverListing());
  if (listing && listing.build !== build) {
    event.waitUntil(outdate(build));
    return new Response("outdated", { status: 409 });
  }
  if (response.ok) event.waitUntil(quietly(cache.put(request, response.clone())));
  return response;
};

const announced = async (client, build) => {
  const listing = await quietly(serverListing());
  await adopt(client, build, listing?.build === build ? listing.text : undefined, !listing || listing.build === build);
};

self.addEventListener("install", (event) => event.waitUntil(self.skipWaiting()));
self.addEventListener("activate", (event) => event.waitUntil(self.clients.claim()));
self.addEventListener("message", (event) => {
  if (event.data?.type === "build" && typeof event.data.build === "string") event.waitUntil(quietly(announced(event.source?.id, event.data.build)));
});
self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);
  if ((request.method !== "GET" && request.method !== "HEAD") || request.headers.has("range") || url.origin !== scope().origin || !url.pathname.startsWith(scope().pathname)) return;
  const path = url.pathname.slice(scope().pathname.length);
  if (request.mode === "navigate") {
    if (path === "" || path === "index.html") event.respondWith(navigate(event));
    return;
  }
  if (path === LISTING) return event.respondWith(listingOf(event));
  event.respondWith(serve(event).catch(() => fetch(request)));
});
