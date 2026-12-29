/** 🛰️ Serves every page from the build it was loaded with: one cache per build, so a redeploy never mixes old and new modules. */
const SCOPE = new URL(self.registration.scope);
const PREVIEW_ONLY = self.location?.search === "?preview=1";
const PREFIX = `procedural-site@${encodeURIComponent(SCOPE.pathname)}`;
const META = `${PREFIX}-meta`;
const LISTING = "%F0%9F%94%A3%EF%B8%8Fsite.json";
const CONTENT_NAMED = [/\.[0-9a-f]{16}\.core\d*\.wasm\.gz\.bin$/, /\/assets\/[^/]+-[A-Za-z0-9_-]{8}\.(?:js|css|wasm|woff2)$/];

const address = (path) => new URL(path, SCOPE).href;
const pinAddress = (client) => address(`__pin/${client}`);
const contentNamed = (url) => CONTENT_NAMED.some((pattern) => pattern.test(new URL(url).pathname));
const quietly = (promise) => promise.catch(() => undefined);

const buildId = async (text) => {
  const listed = JSON.parse(text).build;
  if (listed) return listed;
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(digest).slice(0, 8)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
};

const serverListing = async (signal) => {
  const response = await fetch(address(LISTING), { cache: "no-cache", signal });
  if (!response.ok) throw new Error(`${response.status}`);
  const text = await response.text();
  return { text, build: await buildId(text), site: JSON.parse(text) };
};

const readMeta = async (url) => (await (await caches.open(META)).match(url))?.text();
const writeMeta = async (url, value) => (await caches.open(META)).put(url, new Response(value));
const pinned = async (client) => (client && (await readMeta(pinAddress(client)))) || readMeta(address("__current"));
const buildCache = (build) => `${PREFIX}:${build}`;
const buildCaches = async () => (await caches.keys()).filter((name) => name.startsWith(buildCache("")));

const heldContent = async (request, options, build) => {
  for (const name of await buildCaches()) {
    if (name === buildCache(build)) continue;
    const held = await caches.match(request, { ...options, cacheName: name });
    if (held) return held;
  }
};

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
  const keep = current ? await caches.open(buildCache(current)) : undefined;
  for (const name of await buildCaches()) {
    if (used.has(name.slice(PREFIX.length + 1))) continue;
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
  const cache = await caches.open(buildCache(build));
  if (listing) await quietly(cache.put(address(LISTING), new Response(listing, { headers: { "content-type": "application/json" } })));
  if (client) await writeMeta(pinAddress(client), build);
  if (latest) await writeMeta(address("__current"), build);
  await quietly(sweep());
};

const matchingPage = async (response, site) => {
  const trial = site?.trial === true;
  const expected = trial ? site?.trialIdentity : site?.pageIdentity;
  if (!(trial ? /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/u : /^[a-f0-9]{64}$/u).test(expected ?? "") || !response.body) return false;
  const reader = response.body.getReader(), chunks = []; let size = 0;
  try {
    for (;;) { const { done, value } = await reader.read(); if (done) break; size += value.byteLength; if (size > 1048576) { void quietly(reader.cancel()); return false; } chunks.push(value); }
    const bytes = new Uint8Array(size); let offset = 0; for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.byteLength; }
    const html = new TextDecoder("utf-8", { fatal: true }).decode(bytes).replace(/<!--[\s\S]*?-->|<script\b[^>]*>[\s\S]*?<\/script\s*>/giu, "");
    if (/<!--|<script\b/iu.test(html)) return false;
    const names = html.match(/name=["']semio-(?:page|trial)-identity["']/giu) ?? [];
    const pattern = trial ? /<meta name="semio-trial-identity" content="([0-9a-f-]{36})">\s*<\/head>/gu : /<meta name="semio-page-identity" content="([a-f0-9]{64})">\s*<\/head>/gu;
    const matches = [...html.matchAll(pattern)];
    return names.length === 1 && matches.length === 1 && matches[0][1] === expected;
  } catch { return false; } finally { reader.releaseLock(); }
};

const navigate = async (event) => {
  const page = address("index.html");
  const { signal } = event.request;
  try {
    const pendingListing = quietly(serverListing(signal));
    const response = await fetch(event.request.url, { cache: "no-cache", signal });
    if (response.ok && PREVIEW_ONLY) {
      const listing = await pendingListing;
      if (!listing || !/^[a-f0-9]{16}$/u.test(listing.build) || !await matchingPage(response.clone(), listing.site)) {
        if (response.body) void quietly(response.body.cancel());
        return new Response("preview build unavailable", { status: 503 });
      }
      if (event.resultingClientId) await writeMeta(pinAddress(event.resultingClientId), listing.build);
      return response;
    }
    if (response.ok) {
      const copy = response.clone();
      event.waitUntil(quietly((async () => {
        const listing = await pendingListing;
        const matched = listing && await matchingPage(copy.clone(), listing.site);
        if (!matched || signal?.aborted) {
          if (copy.body) void quietly(copy.body.cancel());
          return;
        }
        const cache = await caches.open(buildCache(listing.build));
        if (signal?.aborted) { if (copy.body) void quietly(copy.body.cancel()); return; }
        await cache.put(page, copy);
        signal?.throwIfAborted();
        await adopt(event.resultingClientId, listing.build, listing.text, true);
      })()));
    }
    return response;
  } catch (error) {
    signal?.throwIfAborted();
    const build = PREVIEW_ONLY ? await pinned(event.clientId) : await readMeta(address("__current"));
    const cache = build && await caches.open(buildCache(build));
    const held = cache && await cache.match(page);
    const listing = cache && await cache.match(address(LISTING));
    const site = listing && await listing.json().catch(() => undefined);
    if (!held || !site || !await matchingPage(held.clone(), site) || (PREVIEW_ONLY && !await previewComplete(cache, site, build))) throw error;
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
    const held = build && (await (await caches.open(buildCache(build))).match(address(LISTING)));
    if (!held) throw error;
    return held;
  }
};

const serve = async (event) => {
  const { request } = event;
  const download = request.headers.get("x-semio-download");
  const build = await quietly(pinned(event.clientId));
  if (!build) return download === null ? fetch(request) : new Response("build unavailable", { status: 503 });
  if (download !== null && download !== build) return new Response("outdated", { status: 409 });
  if (event.resultingClientId) await quietly(writeMeta(pinAddress(event.resultingClientId), build));
  const cache = await quietly(caches.open(buildCache(build)));
  const head = request.method === "HEAD";
  const wanted = head ? request.url : request;
  const named = contentNamed(request.url);
  const matchOptions = { ignoreSearch: true, ignoreVary: true };
  const held = request.headers.has("range") ? undefined : (cache && await quietly(cache.match(wanted, matchOptions))) ?? (named ? await quietly(heldContent(wanted, matchOptions, build)) : undefined);
  if (held) return head ? new Response(null, { status: held.status, headers: held.headers }) : held;
  const response = await fetch(request);
  if (head || (response.status !== 200 && response.status !== 404 && !(download !== null && response.status === 206))) return response;
  if (!named || !response.ok) {
    const listing = await quietly(serverListing());
    if (listing ? listing.build !== build : response.ok) {
      if (response.body) event.waitUntil(quietly(response.body.cancel()));
      if (!listing) return new Response("build unavailable", { status: 503 });
      event.waitUntil(quietly(outdate(build)));
      return new Response("outdated", { status: 409 });
    }
  }
  if (response.ok && cache && download === null) event.waitUntil(quietly(cache.put(request, response.clone())));
  return response;
};

const announced = async (client, build, reply) => {
  try {
    if (!client) throw new Error("Missing service worker client");
    await writeMeta(pinAddress(client), build);
  } catch {
    reply.postMessage({ type: "build-error", build });
    return;
  }
  reply.postMessage({ type: "build-pinned", build });
  const listing = await quietly(serverListing());
  const latest = listing ? listing.build === build : !(await readMeta(address("__current")));
  await adopt(undefined, build, listing?.build === build ? listing.text : undefined, latest);
};

const previewJobs = new Map();
let previewQueue = Promise.resolve();

const previewBytes = async (response, expected) => {
  if (!response.ok || !response.body) throw new Error("preview asset unavailable");
  const reader = response.body.getReader(), chunks = []; let size = 0;
  try {
    for (;;) { const { done, value } = await reader.read(); if (done) break; size += value.byteLength; if (size > expected) throw new Error("preview asset extent changed"); chunks.push(value); }
    if (size !== expected) throw new Error("preview asset extent changed");
    const bytes = new Uint8Array(size); let offset = 0; for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.byteLength; }
    return bytes;
  } catch (error) { void quietly(reader.cancel()); throw error; } finally { reader.releaseLock(); }
};

const previewInventory = (site, identity, build) => {
  if (site.trial !== true || site.trialIdentity !== identity || site.build !== build || !/^[a-f0-9]{16}$/u.test(build) || !Array.isArray(site.components) || site.components.length || !site.availability || Object.values(site.availability).some(value => value !== false) || !site.firstLoad || Object.values(site.firstLoad).some(value => !Array.isArray(value) || value.length) || !Array.isArray(site.files) || !Array.isArray(site.previewStartup) || !site.previewStartup.length) throw new Error("invalid preview listing");
  const inventory = new Map(site.files.map(row => [row.path, row.bytes]));
  const names = new Set(); let total = 0;
  for (const row of site.previewStartup) {
    if (!row || typeof row.path !== "string" || !row.path || row.path.split("/").some(part => !part || part === "." || part === "..") || /[?#\\]/u.test(row.path) || /\.wasm(?:\.|$)/u.test(row.path) || names.has(row.path) || !Number.isSafeInteger(row.bytes) || row.bytes < 0 || row.bytes > 100000000 || !/^[a-f0-9]{64}$/u.test(row.sha256) || inventory.get(row.path) !== row.bytes) throw new Error("invalid preview asset");
    names.add(row.path); total += row.bytes;
    if (!Number.isSafeInteger(total) || total > 1000000000) throw new Error("preview assets exceed extent");
  }
  if (!names.has("index.html")) throw new Error("preview page missing");
  return total;
};

const previewComplete = async (cache, site, build) => {
  try {
    previewInventory(site, site.trialIdentity, build);
    for (const row of site.previewStartup) {
      const url = address(row.path.split("/").map(encodeURIComponent).join("/"));
      const held = await cache.match(url); if (!held) return false;
      const bytes = await previewBytes(held, row.bytes);
      const digest = [...new Uint8Array(await crypto.subtle.digest("SHA-256", bytes))].map(byte => byte.toString(16).padStart(2, "0")).join("");
      if (digest !== row.sha256) return false;
    }
    return true;
  } catch { return false; }
};

const warmPreview = async (identity, reply, signal, client) => {
  const first = await serverListing(signal), site = first.site;
  const total = previewInventory(site, identity, first.build);
  const stageName = buildCache("preview-stage-" + crypto.randomUUID());
  const stage = await caches.open(stageName);
  try {
    let completed = 0;
    for (const row of site.previewStartup) {
      signal.throwIfAborted();
      const url = address(row.path.split("/").map(encodeURIComponent).join("/"));
      const response = await fetch(url, { cache: "no-cache", signal });
      const bytes = await previewBytes(response, row.bytes);
      const digest = [...new Uint8Array(await crypto.subtle.digest("SHA-256", bytes))].map(byte => byte.toString(16).padStart(2, "0")).join("");
      if (digest !== row.sha256) throw new Error("preview asset digest changed");
      const headers = new Headers(response.headers); headers.delete("content-encoding"); headers.delete("content-length");
      const checked = new Response(bytes, { headers });
      if (row.path === "index.html" && !await matchingPage(checked.clone(), site)) throw new Error("preview page identity changed");
      await stage.put(url, checked);
      completed += row.bytes; reply.postMessage({ type: "preview-progress", completed, total });
    }
    const current = await serverListing(signal);
    if (current.text !== first.text || current.build !== first.build) throw new Error("preview build changed");
    signal.throwIfAborted();
    const cache = await caches.open(buildCache(first.build));
    for (const row of site.previewStartup) {
      signal.throwIfAborted();
      const url = address(row.path.split("/").map(encodeURIComponent).join("/"));
      const held = await stage.match(url); if (!held) throw new Error("preview stage incomplete");
      await cache.put(url, held);
    }
    await cache.put(address(LISTING), new Response(first.text, { headers: { "content-type": "application/json" } }));
    const final = await serverListing(signal);
    if (final.text !== first.text || final.build !== first.build) throw new Error("preview build changed");
    signal.throwIfAborted();
    await writeMeta(pinAddress(client), first.build);
    await writeMeta(address("__current"), first.build);
    await quietly(sweep());
    reply.postMessage({ type: "preview-ready", build: first.build });
  } finally { await quietly(caches.delete(stageName)); }
};

self.addEventListener("install", (event) => event.waitUntil(PREVIEW_ONLY ? Promise.resolve() : self.skipWaiting()));
self.addEventListener("activate", (event) => event.waitUntil(PREVIEW_ONLY ? Promise.resolve() : self.clients.claim()));
self.addEventListener("message", (event) => {
  if (PREVIEW_ONLY && event.data?.type === "check-preview" && event.ports[0]) {
    const reply = event.ports[0];
    event.waitUntil((async () => {
      try {
        const build = await pinned(event.source?.id);
        const cache = build && await caches.open(buildCache(build));
        const listing = cache && await cache.match(address(LISTING));
        const site = listing && await listing.json();
        if (!site || site.trialIdentity !== event.data.identity || !await previewComplete(cache, site, build)) throw new Error("preview incomplete");
        if (event.source?.id) await writeMeta(pinAddress(event.source.id), build);
        reply.postMessage({ type: "preview-ready", build });
      } catch { reply.postMessage({ type: "preview-failed" }); }
    })());
    return;
  }
  if (PREVIEW_ONLY && event.data?.type === "cancel-preview") { previewJobs.get(event.source?.id)?.abort(); return; }
  if (PREVIEW_ONLY && event.data?.type === "warm-preview" && event.source?.id && event.ports[0]) {
    const client = event.source.id, reply = event.ports[0], controller = new AbortController();
    previewJobs.get(client)?.abort(); previewJobs.set(client, controller);
    const run = async () => {
      const timer = setTimeout(() => controller.abort(), 30000);
      try { await warmPreview(event.data.identity, reply, controller.signal, client); }
      catch { reply.postMessage({ type: "preview-failed" }); }
      finally { clearTimeout(timer); if (previewJobs.get(client) === controller) previewJobs.delete(client); }
    };
    previewQueue = previewQueue.then(run, run); event.waitUntil(previewQueue); return;
  }
  if (event.data?.type === "build" && typeof event.data.build === "string" && event.ports[0]) event.waitUntil(quietly(announced(event.source?.id, event.data.build, event.ports[0])));
});
self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);
  if ((request.method !== "GET" && request.method !== "HEAD") || (request.headers.has("range") && !request.headers.has("x-semio-download")) || url.origin !== SCOPE.origin || !url.pathname.startsWith(SCOPE.pathname)) return;
  const path = url.pathname.slice(SCOPE.pathname.length);
  if (request.mode === "navigate") {
    if (path === "" || path === "index.html") event.respondWith(navigate(event));
    return;
  }
  if (path === LISTING) return event.respondWith(listingOf(event));
  event.respondWith(serve(event));
});
