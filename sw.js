(() => {
  /* verified-worker:/Users/ueli/Documents/semio/🏢️semio-tech/🎡️play/🔨️modules/🌀️procedural-site/⬇️download/🛂️listing/🟦️.ts */
  var SITE_CHUNK_BYTES_V1 = 1048576;
  var safeSitePathV1 = (value) => typeof value === "string" && value.length > 0 && value.length <= 256 && !/[\\:*?"<>|#\p{Cc}]/u.test(value) && value.split("/").every((part) => part !== "" && part !== "." && part !== ".." && part.toLowerCase() !== ".git" && part !== ".workspace-events" && !/[. ]$/u.test(part) && !/^(?:con|prn|aux|nul|com[1-9]|lpt[1-9])(?:\.|$)/iu.test(part));
  function siteFileRowsV1(value) {
    if (!Array.isArray(value))
      return false;
    const paths = new Set, digest = (row) => typeof row === "string" && /^[a-f0-9]{64}$/u.test(row);
    for (const row of value) {
      if (!row || typeof row !== "object" || Array.isArray(row) || Object.keys(row).some((key) => key !== "path" && key !== "bytes" && key !== "sha256" && key !== "chunks") || !safeSitePathV1(row.path) || !Number.isSafeInteger(row.bytes) || row.bytes < 0 || !digest(row.sha256) || paths.has(row.path))
        return false;
      if (row.bytes > SITE_CHUNK_BYTES_V1 ? !Array.isArray(row.chunks) || row.chunks.length !== Math.ceil(row.bytes / SITE_CHUNK_BYTES_V1) || !row.chunks.every(digest) : row.chunks !== undefined)
        return false;
      paths.add(row.path);
    }
    return true;
  }

  /* verified-worker:/Users/ueli/Documents/semio/🏢️semio-tech/🎡️play/🔨️modules/🌀️procedural-site/⬇️download/🛡️integrity/🟦️.ts */
  var digest = async (block) => Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256", block)), (byte) => byte.toString(16).padStart(2, "0")).join("");
  var transferHeaders = new Set(["content-encoding", "content-length", "content-range"]);
  function siteFileBodyHeadersV1(headers) {
    return [...headers].filter(([name]) => !transferHeaders.has(name));
  }
  function verifySiteFileResponseV1(response, witness, signal, verification = {}) {
    signal?.throwIfAborted();
    if (response.status !== 200 || !response.body)
      throw new Error("Missing site file response");
    const source = response.body.getReader();
    const hashes = witness.chunks ?? [witness.sha256];
    let input;
    let inputOffset = 0, index = 0, released = 0;
    let sourceCancellation;
    let held = true;
    const release = () => {
      if (!held)
        return;
      held = false;
      signal?.removeEventListener("abort", aborted);
      source.releaseLock();
    };
    const cancel = (reason) => sourceCancellation ??= source.cancel(reason).catch(() => {
      return;
    }).finally(release);
    const aborted = () => {
      cancel(signal?.reason);
    };
    signal?.addEventListener("abort", aborted, { once: true });
    const read = async () => {
      signal?.throwIfAborted();
      const next = await source.read();
      signal?.throwIfAborted();
      return next;
    };
    const body = new ReadableStream({
      async pull(controller) {
        try {
          signal?.throwIfAborted();
          const block = new Uint8Array(Math.min(SITE_CHUNK_BYTES_V1, witness.bytes - released));
          let offset = 0;
          while (offset < block.byteLength) {
            if (!input || inputOffset === input.byteLength) {
              const next = await read();
              if (next.done)
                throw new Error("Incomplete site file");
              input = next.value;
              inputOffset = 0;
            }
            const length = Math.min(input.byteLength - inputOffset, block.byteLength - offset);
            block.set(input.subarray(inputOffset, inputOffset + length), offset);
            offset += length;
            inputOffset += length;
          }
          if (await digest(block) !== hashes[index])
            throw new Error("Site file content does not match the build");
          signal?.throwIfAborted();
          const last = index + 1 === hashes.length;
          if (last) {
            if (input && inputOffset < input.byteLength)
              throw new Error("Oversized site file");
            for (;; ) {
              const next = await read();
              if (next.done)
                break;
              if (next.value.byteLength)
                throw new Error("Oversized site file");
            }
            release();
          }
          index++;
          released += block.byteLength;
          if (block.byteLength) {
            verification.progress?.(released);
            controller.enqueue(block);
          }
          if (last)
            controller.close();
        } catch (error) {
          cancel(error);
          verification.failed?.(error);
          controller.error(error);
        }
      },
      cancel
    }, { highWaterMark: 0 });
    return new Response(body, { status: response.status, statusText: response.statusText, headers: siteFileBodyHeadersV1(response.headers) });
  }
  async function hasVerifiedSiteFileV1(held, witness, signal) {
    if (!(held instanceof Response))
      return false;
    try {
      const reader = verifySiteFileResponseV1(held, witness, signal).body.getReader();
      try {
        while (!(await reader.read()).done) {}
      } finally {
        reader.releaseLock();
      }
      return true;
    } catch {
      signal?.throwIfAborted();
      return false;
    }
  }

  /* verified-worker:/Users/ueli/Documents/semio/🏢️semio-tech/🎡️play/🔨️modules/🌀️procedural-site/🛰️worker/native-integrity.ts */
  var addressedFile = (path, scope) => new URL(path.split("/").map(encodeURIComponent).join("/"), scope).href;
  function nativeFileLedgerV1(value, build, scope) {
    if (!value || typeof value !== "object")
      return;
    const site = value;
    if (site.build !== build || !siteFileRowsV1(site.files))
      return;
    return new Map(site.files.map((row) => [addressedFile(row.path, scope), row]));
  }
  async function nativeStartupReadyV1(cache, page, value, build, scope, signal) {
    const ledger = nativeFileLedgerV1(value, build, scope);
    const pageWitness = ledger?.get(addressedFile("index.html", scope));
    if (!ledger || !pageWitness || !await hasVerifiedSiteFileV1(page, pageWitness, signal))
      return false;
    const site = value;
    if (!Array.isArray(site.editors) || !site.firstLoad || typeof site.firstLoad !== "object")
      return false;
    const first = site.firstLoad;
    const available = site.availability && typeof site.availability === "object" ? site.availability : {};
    const matches = new Map;
    for (const editor of site.editors) {
      if (typeof editor !== "string" || site.trial === true && available[editor] !== true)
        continue;
      const paths = first[editor];
      if (!Array.isArray(paths) || !paths.length || !paths.every(safeSitePathV1))
        continue;
      let valid = true;
      for (const path of paths) {
        signal?.throwIfAborted();
        const url = addressedFile(path, scope);
        const witness = ledger.get(url);
        if (!witness) {
          valid = false;
          break;
        }
        let verified = matches.get(url);
        if (verified === undefined) {
          const response = await cache.match(url);
          signal?.throwIfAborted();
          verified = await hasVerifiedSiteFileV1(response, witness, signal);
          matches.set(url, verified);
        }
        if (!verified) {
          valid = false;
          break;
        }
      }
      if (valid)
        return true;
    }
    return false;
  }

  /* verified-worker:/Users/ueli/Documents/semio/🏢️semio-tech/🎡️play/🔨️modules/🌀️procedural-site/🛰️worker/🟨️.js */
  var SCOPE = new URL(self.registration.scope);
  var PREVIEW_ONLY = new URL(self.location?.search ?? "", SCOPE).searchParams.has("preview");
  var PREFIX = `procedural-site@${encodeURIComponent(SCOPE.pathname)}`;
  var META = `${PREFIX}-meta`;
  var LISTING = "%F0%9F%94%A3%EF%B8%8Fsite.json";
  var nativeLedgers = new Map;
  var CONTENT_NAMED = [/\.[0-9a-f]{16}\.core\d*\.wasm\.gz\.bin$/, /\/assets\/[^/]+-[A-Za-z0-9_-]{8}\.(?:js|css|wasm|woff2)$/];
  var address = (path) => new URL(path, SCOPE).href;
  var pinAddress = (client) => address(`__pin/${client}`);
  var contentNamed = (url) => CONTENT_NAMED.some((pattern) => pattern.test(new URL(url).pathname));
  var quietly = (promise) => promise.catch(() => {
    return;
  });
  var buildId = async (text) => {
    const listed = JSON.parse(text).build;
    if (listed)
      return listed;
    const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
    return [...new Uint8Array(digest).slice(0, 8)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
  };
  var serverListing = async (signal) => {
    const response = await fetch(address(LISTING), { cache: "no-cache", signal });
    if (!response.ok)
      throw new Error(`${response.status}`);
    const text = await response.text();
    return { text, build: await buildId(text), site: JSON.parse(text) };
  };
  var readMeta = async (url) => (await (await caches.open(META)).match(url))?.text();
  var writeMeta = async (url, value, signal) => {
    const meta = await caches.open(META);
    signal?.throwIfAborted();
    await meta.put(url, new Response(value));
  };
  var pinned = async (client) => client && await readMeta(pinAddress(client)) || readMeta(address("__current"));
  var buildCache = (build) => `${PREFIX}:${build}`;
  var buildCaches = async () => (await caches.keys()).filter((name) => name.startsWith(buildCache("")) && /^[a-f0-9]{16}$/u.test(name.slice(buildCache("").length)));
  var heldContent = async (request, options, build) => {
    for (const name of await buildCaches()) {
      if (name === buildCache(build))
        continue;
      const held = await caches.match(request, { ...options, cacheName: name });
      if (held)
        return held;
    }
  };
  var sweep = async () => {
    const meta = await caches.open(META);
    const current = await readMeta(address("__current"));
    const clients = new Set((await self.clients.matchAll({ includeUncontrolled: true, type: "all" })).map((client) => client.id));
    const used = new Set([current]);
    for (const request of await meta.keys()) {
      const client = /\/__pin\/([^/]+)$/.exec(request.url)?.[1];
      if (!client)
        continue;
      if (clients.has(client))
        used.add(await (await meta.match(request)).text());
      else
        await meta.delete(request);
    }
    const keep = current ? await caches.open(buildCache(current)) : undefined;
    for (const name of await buildCaches()) {
      if (used.has(name.slice(PREFIX.length + 1)))
        continue;
      if (keep) {
        const listed = await keep.match(address(LISTING));
        const wanted = new Set(listed ? (await listed.json()).files.map((file) => address(file.path.split("/").map(encodeURIComponent).join("/"))) : []);
        const old = await caches.open(name);
        for (const request of await old.keys())
          if (wanted.has(request.url) && contentNamed(request.url) && !await keep.match(request))
            await quietly(keep.put(request, await old.match(request)));
      }
      await caches.delete(name);
      nativeLedgers.delete(name.slice(PREFIX.length + 1));
    }
  };
  var adopt = async (client, build, listing, latest) => {
    const cache = await caches.open(buildCache(build));
    if (listing) {
      await quietly(cache.put(address(LISTING), new Response(listing, { headers: { "content-type": "application/json" } })));
      nativeLedgers.delete(build);
    }
    if (client)
      await writeMeta(pinAddress(client), build);
    if (latest)
      await writeMeta(address("__current"), build);
    await quietly(sweep());
  };
  var matchingPage = async (response, site) => {
    const trial = site?.trial === true;
    const expected = trial ? site?.trialIdentity : site?.pageIdentity;
    if (!(trial ? /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/u : /^[a-f0-9]{64}$/u).test(expected ?? "") || !response.body)
      return false;
    const reader = response.body.getReader(), chunks = [];
    let size = 0;
    try {
      for (;; ) {
        const { done, value } = await reader.read();
        if (done)
          break;
        size += value.byteLength;
        if (size > 1048576) {
          quietly(reader.cancel());
          return false;
        }
        chunks.push(value);
      }
      const bytes = new Uint8Array(size);
      let offset = 0;
      for (const chunk of chunks) {
        bytes.set(chunk, offset);
        offset += chunk.byteLength;
      }
      const html = new TextDecoder("utf-8", { fatal: true }).decode(bytes).replace(/<!--[\s\S]*?-->|<script\b[^>]*>[\s\S]*?<\/script\s*>/giu, "");
      if (/<!--|<script\b/iu.test(html))
        return false;
      const names = html.match(/name=["']semio-(?:page|trial)-identity["']/giu) ?? [];
      const pattern = trial ? /<meta name="semio-trial-identity" content="([0-9a-f-]{36})">\s*<\/head>/gu : /<meta name="semio-page-identity" content="([a-f0-9]{64})">\s*<\/head>/gu;
      const matches = [...html.matchAll(pattern)];
      return names.length === 1 && matches.length === 1 && matches[0][1] === expected;
    } catch {
      return false;
    } finally {
      reader.releaseLock();
    }
  };
  var savedNavigation = async (event) => {
    const page = address("index.html");
    const { signal } = event.request;
    const build = PREVIEW_ONLY ? await pinned(event.clientId) : await readMeta(address("__current"));
    const cache = build && await caches.open(buildCache(build));
    const held = cache && await cache.match(page);
    const listing = cache && await cache.match(address(LISTING));
    const site = listing && await listing.json().catch(() => {
      return;
    });
    if (!held || !site || !await matchingPage(held.clone(), site))
      return;
    const complete = PREVIEW_ONLY ? await previewComplete(cache, site, build, signal) : await nativeStartupReadyV1(cache, held.clone(), site, build, SCOPE, signal);
    signal?.throwIfAborted();
    if (!complete)
      return;
    if (event.resultingClientId)
      await quietly(writeMeta(pinAddress(event.resultingClientId), build));
    return held;
  };
  var navigate = async (event) => {
    const page = address("index.html");
    const { signal } = event.request;
    try {
      const pendingListing = quietly(serverListing(signal));
      const response = await fetch(event.request.url, { cache: "no-cache", signal });
      if (PREVIEW_ONLY && [408, 500, 502, 503, 504].includes(response.status)) {
        const saved = await quietly(savedNavigation(event));
        signal?.throwIfAborted();
        if (saved) {
          if (response.body)
            event.waitUntil(quietly(response.body.cancel()));
          return saved;
        }
      }
      if (response.ok && PREVIEW_ONLY) {
        const listing = await pendingListing;
        if (!listing || !/^[a-f0-9]{16}$/u.test(listing.build) || !await matchingPage(response.clone(), listing.site)) {
          if (response.body)
            quietly(response.body.cancel());
          return new Response("preview build unavailable", { status: 503 });
        }
        if (event.resultingClientId)
          await writeMeta(pinAddress(event.resultingClientId), listing.build);
        return response;
      }
      if (response.ok) {
        const copy = response.clone();
        event.waitUntil(quietly((async () => {
          const listing = await pendingListing;
          const matched = listing && await matchingPage(copy.clone(), listing.site);
          if (!matched || signal?.aborted) {
            if (copy.body)
              quietly(copy.body.cancel());
            return;
          }
          const cache = await caches.open(buildCache(listing.build));
          if (signal?.aborted) {
            if (copy.body)
              quietly(copy.body.cancel());
            return;
          }
          await cache.put(page, copy);
          signal?.throwIfAborted();
          await adopt(event.resultingClientId, listing.build, listing.text, true);
        })()));
      }
      return response;
    } catch (error) {
      signal?.throwIfAborted();
      const saved = await savedNavigation(event);
      if (!saved)
        throw error;
      return saved;
    }
  };
  var outdate = async (build) => {
    for (const client of await self.clients.matchAll({ type: "window" }))
      if (await pinned(client.id) === build)
        client.postMessage({ type: "outdated" });
  };
  var listingOf = async (event) => {
    try {
      return await fetch(event.request);
    } catch (error) {
      const build = await pinned(event.clientId);
      const held = build && await (await caches.open(buildCache(build))).match(address(LISTING));
      if (!held)
        throw error;
      return held;
    }
  };
  var nativeLedgerOf = (cache, build) => {
    const previous = nativeLedgers.get(build);
    if (previous)
      return previous;
    const loading = cache.match(address(LISTING)).then(async (listing) => nativeFileLedgerV1(await listing?.json(), build, SCOPE));
    nativeLedgers.set(build, loading);
    const retire = () => {
      if (nativeLedgers.get(build) === loading)
        nativeLedgers.delete(build);
    };
    loading.then((ledger) => {
      if (!ledger)
        retire();
    }, retire);
    return loading;
  };
  var nativeWitness = async (cache, build, url) => {
    const ledger = await nativeLedgerOf(cache, build);
    const target = new URL(url);
    target.search = "";
    target.hash = "";
    return ledger?.get(target.href);
  };
  var serve = async (event) => {
    const { request } = event;
    const download = request.headers.get("x-semio-download");
    const build = await quietly(pinned(event.clientId));
    if (!build)
      return download === null ? fetch(request) : new Response("build unavailable", { status: 503 });
    if (download !== null && download !== build)
      return new Response("outdated", { status: 409 });
    if (event.resultingClientId)
      await quietly(writeMeta(pinAddress(event.resultingClientId), build));
    const cache = await quietly(caches.open(buildCache(build)));
    const head = request.method === "HEAD";
    const wanted = head ? request.url : request;
    const named = contentNamed(request.url);
    const matchOptions = { ignoreSearch: true, ignoreVary: true };
    const held = download !== null || request.headers.has("range") ? undefined : (cache && await quietly(cache.match(wanted, matchOptions))) ?? (!PREVIEW_ONLY && named ? await quietly(heldContent(wanted, matchOptions, build)) : undefined);
    const listing = PREVIEW_ONLY && cache && download === null ? await quietly(cache.match(address(LISTING))) : undefined;
    let witness;
    if (PREVIEW_ONLY && listing) {
      try {
        const site = await listing.json();
        previewInventory(site, site.trialIdentity, build);
        const ledger = nativeFileLedgerV1(site, build, SCOPE), target = new URL(request.url);
        target.search = "";
        target.hash = "";
        witness = ledger?.get(target.href);
      } catch {
        request.signal?.throwIfAborted();
      }
    } else if (!PREVIEW_ONLY && download === null && cache)
      witness = await quietly(nativeWitness(cache, build, request.url));
    if (held) {
      if (head && witness && await hasVerifiedSiteFileV1(held, witness, request.signal))
        return new Response(null, { status: held.status, headers: held.headers });
      if (!head && witness)
        return verifySiteFileResponseV1(held, witness, request.signal);
      if (held.body && !held.bodyUsed)
        event.waitUntil(quietly(held.body.cancel()));
      if (PREVIEW_ONLY && listing && !witness)
        return new Response("build unavailable", { status: 503 });
    }
    const response = await fetch(request, download === null ? undefined : { cache: "reload" });
    if (head || response.status !== 200 && response.status !== 404 && !(download !== null && response.status === 206))
      return response;
    if (!named || !response.ok) {
      const listing = await quietly(serverListing());
      if (listing ? listing.build !== build : response.ok) {
        if (response.body)
          event.waitUntil(quietly(response.body.cancel()));
        if (!listing)
          return new Response("build unavailable", { status: 503 });
        event.waitUntil(quietly(outdate(build)));
        return new Response("outdated", { status: 409 });
      }
    }
    if (witness && response.status === 200) {
      const verified = verifySiteFileResponseV1(response, witness, request.signal);
      if (witness.bytes <= SITE_CHUNK_BYTES_V1)
        event.waitUntil(quietly(cache.put(request, verified.clone())));
      return verified;
    }
    if (response.ok && cache && download === null && PREVIEW_ONLY)
      event.waitUntil(quietly(cache.put(request, response.clone())));
    return response;
  };
  var announced = async (client, build, reply) => {
    try {
      if (!client)
        throw new Error("Missing service worker client");
      await writeMeta(pinAddress(client), build);
    } catch {
      reply.postMessage({ type: "build-error", build });
      return;
    }
    reply.postMessage({ type: "build-pinned", build });
    const listing = await quietly(serverListing());
    const latest = listing ? listing.build === build : !await readMeta(address("__current"));
    await adopt(undefined, build, listing?.build === build ? listing.text : undefined, latest);
  };
  var previewJobs = new Map;
  var previewWarming = new Map;
  var previewQueue = Promise.resolve();
  var previewBytes = async (response, expected, signal) => {
    if (!response.ok || !response.body)
      throw new Error("preview asset unavailable");
    const reader = response.body.getReader(), chunks = [];
    let size = 0;
    const abort = () => {
      quietly(reader.cancel(signal?.reason));
    };
    signal?.addEventListener("abort", abort, { once: true });
    try {
      signal?.throwIfAborted();
      for (;; ) {
        const { done, value } = await reader.read();
        signal?.throwIfAborted();
        if (done)
          break;
        size += value.byteLength;
        if (size > expected)
          throw new Error("preview asset extent changed");
        chunks.push(value);
      }
      if (size !== expected)
        throw new Error("preview asset extent changed");
      const bytes = new Uint8Array(size);
      let offset = 0;
      for (const chunk of chunks) {
        bytes.set(chunk, offset);
        offset += chunk.byteLength;
      }
      return bytes;
    } catch (error) {
      quietly(reader.cancel(error));
      throw error;
    } finally {
      signal?.removeEventListener("abort", abort);
      reader.releaseLock();
    }
  };
  var previewInventory = (site, identity, build) => {
    if (site.trial !== true || site.trialIdentity !== identity || site.build !== build || !/^[a-f0-9]{16}$/u.test(build) || !Array.isArray(site.components) || site.components.length || !site.availability || Object.values(site.availability).some((value) => value !== false) || !site.firstLoad || Object.values(site.firstLoad).some((value) => !Array.isArray(value) || value.length) || !Array.isArray(site.files) || !Array.isArray(site.previewStartup) || !site.previewStartup.length)
      throw new Error("invalid preview listing");
    const ledger = nativeFileLedgerV1(site, build, SCOPE);
    if (!ledger)
      throw new Error("invalid preview file ledger");
    const names = new Set;
    let total = 0;
    for (const row of site.previewStartup) {
      if (!row || typeof row.path !== "string" || !row.path || row.path.split("/").some((part) => !part || part === "." || part === "..") || /[?#\\]/u.test(row.path) || /\.wasm(?:\.|$)/u.test(row.path) || names.has(row.path) || !Number.isSafeInteger(row.bytes) || row.bytes < 0 || row.bytes > 1e8 || !/^[a-f0-9]{64}$/u.test(row.sha256))
        throw new Error("invalid preview asset");
      const witness = ledger.get(address(row.path.split("/").map(encodeURIComponent).join("/")));
      if (!witness || witness.bytes !== row.bytes || witness.sha256 !== row.sha256)
        throw new Error("preview witness mismatch");
      names.add(row.path);
      total += row.bytes;
      if (!Number.isSafeInteger(total) || total > 1e9)
        throw new Error("preview assets exceed extent");
    }
    if (!names.has("index.html"))
      throw new Error("preview page missing");
    return total;
  };
  var previewComplete = async (cache, site, build, signal) => {
    try {
      previewInventory(site, site.trialIdentity, build);
      const ledger = nativeFileLedgerV1(site, build, SCOPE);
      for (const row of site.previewStartup) {
        signal?.throwIfAborted();
        const url = address(row.path.split("/").map(encodeURIComponent).join("/"));
        const held = await cache.match(url);
        if (!held)
          return false;
        const witness = ledger.get(url);
        if (witness.chunks && !await hasVerifiedSiteFileV1(held.clone(), witness, signal))
          return false;
        const bytes = await previewBytes(held, row.bytes, signal);
        const digest = [...new Uint8Array(await crypto.subtle.digest("SHA-256", bytes))].map((byte) => byte.toString(16).padStart(2, "0")).join("");
        signal?.throwIfAborted();
        if (digest !== row.sha256)
          return false;
      }
      return true;
    } catch {
      return false;
    }
  };
  var checkedPreviewResponse = async (response, row, site, signal, witness) => {
    const bytes = await previewBytes(response, row.bytes, signal);
    const digest = [...new Uint8Array(await crypto.subtle.digest("SHA-256", bytes))].map((byte) => byte.toString(16).padStart(2, "0")).join("");
    signal.throwIfAborted();
    if (digest !== row.sha256)
      throw new Error("preview asset digest changed");
    const headers = new Headers(response.headers);
    headers.delete("content-encoding");
    headers.delete("content-length");
    const checked = new Response(bytes, { headers });
    if (witness?.chunks && !await hasVerifiedSiteFileV1(checked.clone(), witness, signal))
      throw new Error("preview chunk witness changed");
    if (row.path === "index.html" && !await matchingPage(checked.clone(), site))
      throw new Error("preview page identity changed");
    signal.throwIfAborted();
    return checked;
  };
  var warmPreview = async (identity, reply, signal, client) => {
    const first = await serverListing(signal), site = first.site;
    const total = previewInventory(site, identity, first.build);
    const ledger = nativeFileLedgerV1(site, first.build, SCOPE);
    const stageName = buildCache("preview-stage-" + crypto.randomUUID());
    const stage = await caches.open(stageName);
    try {
      let completed = 0, reusable = false;
      const cacheName = buildCache(first.build);
      try {
        const heldListing = await caches.match(address(LISTING), { cacheName });
        if (heldListing)
          reusable = new TextDecoder("utf-8", { fatal: true }).decode(await previewBytes(heldListing, new TextEncoder().encode(first.text).byteLength, signal)) === first.text;
      } catch {
        signal.throwIfAborted();
      }
      const stageAsset = async (row, assetSignal) => {
        assetSignal.throwIfAborted();
        const url = address(row.path.split("/").map(encodeURIComponent).join("/"));
        let checked;
        if (reusable) {
          try {
            const held = await caches.match(url, { cacheName });
            if (held)
              checked = await checkedPreviewResponse(held, row, site, assetSignal, ledger.get(url));
          } catch {
            assetSignal.throwIfAborted();
          }
        }
        if (!checked)
          checked = await checkedPreviewResponse(await fetch(url, { cache: "no-cache", signal: assetSignal }), row, site, assetSignal, ledger.get(url));
        assetSignal.throwIfAborted();
        await stage.put(url, checked);
        assetSignal.throwIfAborted();
        completed += row.bytes;
        reply.postMessage({ type: "preview-progress", completed, total });
      };
      const stageBatch = async (batch) => {
        const stop = new AbortController;
        const assetSignal = AbortSignal.any([signal, stop.signal]);
        await Promise.all(batch.map((row) => stageAsset(row, assetSignal).catch((error) => stop.abort(error))));
        assetSignal.throwIfAborted();
      };
      const parallelAssets = 3, parallelBytes = 4 * 1024 * 1024;
      let batch = [], batchBytes = 0;
      for (const row of site.previewStartup) {
        if (batch.length === parallelAssets || batch.length && batchBytes + row.bytes > parallelBytes) {
          await stageBatch(batch);
          batch = [];
          batchBytes = 0;
        }
        batch.push(row);
        batchBytes += row.bytes;
      }
      await stageBatch(batch);
      const current = await serverListing(signal);
      if (current.text !== first.text || current.build !== first.build)
        throw new Error("preview build changed");
      signal.throwIfAborted();
      const cache = await caches.open(buildCache(first.build));
      for (const row of site.previewStartup) {
        signal.throwIfAborted();
        const url = address(row.path.split("/").map(encodeURIComponent).join("/"));
        const held = await stage.match(url);
        if (!held)
          throw new Error("preview stage incomplete");
        await cache.put(url, held);
      }
      await cache.put(address(LISTING), new Response(first.text, { headers: { "content-type": "application/json" } }));
      const final = await serverListing(signal);
      if (final.text !== first.text || final.build !== first.build)
        throw new Error("preview build changed");
      signal.throwIfAborted();
      await writeMeta(pinAddress(client), first.build, signal);
      await writeMeta(address("__current"), first.build, signal);
      await quietly(sweep());
      reply.postMessage({ type: "preview-ready", build: first.build });
    } finally {
      await quietly(caches.delete(stageName));
    }
  };
  self.addEventListener("install", (event) => event.waitUntil(PREVIEW_ONLY ? Promise.resolve() : self.skipWaiting()));
  self.addEventListener("activate", (event) => event.waitUntil(PREVIEW_ONLY ? Promise.resolve() : self.clients.claim()));
  self.addEventListener("message", (event) => {
    const client = event.source?.id, requestId = event.data?.requestId;
    const validRequest = typeof client === "string" && typeof requestId === "string" && /^[a-f0-9-]{36}$/u.test(requestId);
    const key = validRequest ? JSON.stringify([client, requestId]) : null;
    if (PREVIEW_ONLY && event.data?.type === "cancel-preview") {
      if (key)
        previewJobs.get(key)?.abort();
      return;
    }
    if (PREVIEW_ONLY && validRequest && event.ports[0] && (event.data?.type === "check-preview" || event.data?.type === "warm-preview")) {
      if (previewJobs.has(key))
        return;
      const port = event.ports[0], reply = { postMessage: (value) => port.postMessage({ ...value, requestId }) }, controller = new AbortController;
      const warm = event.data.type === "warm-preview";
      if (warm) {
        previewWarming.get(client)?.abort();
        previewWarming.set(client, controller);
      }
      previewJobs.set(key, controller);
      const timer = setTimeout(() => controller.abort(), 30000);
      const run = async () => {
        try {
          controller.signal.throwIfAborted();
          if (warm)
            await warmPreview(event.data.identity, reply, controller.signal, client);
          else {
            const build = await pinned(client);
            const cache = build && await caches.open(buildCache(build));
            const listing = cache && await cache.match(address(LISTING));
            const site = listing && await listing.json();
            if (!site || site.trialIdentity !== event.data.identity || !await previewComplete(cache, site, build, controller.signal))
              throw new Error("preview incomplete");
            controller.signal.throwIfAborted();
            await writeMeta(pinAddress(client), build);
            controller.signal.throwIfAborted();
            reply.postMessage({ type: "preview-ready", build });
          }
        } catch {
          reply.postMessage({ type: "preview-failed" });
        } finally {
          clearTimeout(timer);
          if (previewJobs.get(key) === controller)
            previewJobs.delete(key);
          if (warm && previewWarming.get(client) === controller)
            previewWarming.delete(client);
        }
      };
      if (warm) {
        previewQueue = previewQueue.then(run, run);
        event.waitUntil(previewQueue);
      } else
        event.waitUntil(run());
      return;
    }
    if (event.data?.type === "build" && typeof event.data.build === "string" && event.ports[0])
      event.waitUntil(quietly(announced(event.source?.id, event.data.build, event.ports[0])));
  });
  self.addEventListener("fetch", (event) => {
    const { request } = event;
    const url = new URL(request.url);
    if (request.method !== "GET" && request.method !== "HEAD" || request.headers.has("range") && !request.headers.has("x-semio-download") || url.origin !== SCOPE.origin || !url.pathname.startsWith(SCOPE.pathname))
      return;
    const path = url.pathname.slice(SCOPE.pathname.length);
    if (request.mode === "navigate") {
      if (path === "" || path === "index.html")
        event.respondWith(navigate(event));
      return;
    }
    if (path === LISTING)
      return event.respondWith(listingOf(event));
    event.respondWith(serve(event));
  });
})();
