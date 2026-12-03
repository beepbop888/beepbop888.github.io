'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"assets/AssetManifest.bin": "4f4ca568a26733dfc1354bb3506a5ccd",
"assets/AssetManifest.bin.json": "45c351100000eb80ee5a72b06838de80",
"assets/AssetManifest.json": "541c43f661ed2b7455651a5e778a9be0",
"assets/assets/cues/done.wav": "7cbecc62ad45d6b59fc90559fa691908",
"assets/assets/cues/go.wav": "5d4eaa3a3f83543010e14b8a2462e18c",
"assets/assets/cues/tick.wav": "5f9bdb984371a98d8330823df2950b41",
"assets/assets/exercises/assisted-pull-ups-peak.webp": "c920db974f34deb944750757bfd0e496",
"assets/assets/exercises/assisted-pull-ups-start.webp": "fc7094628ebeb704a345cf522e3fa273",
"assets/assets/exercises/band-assisted-pull-ups-peak.webp": "a23a23f6c3c2056c7d82fa4e658d640b",
"assets/assets/exercises/band-assisted-pull-ups-start.webp": "9f2e7c0c5e67efadbe3f448ed0a9b62e",
"assets/assets/exercises/chin-ups-peak.webp": "14dcdfc0b10f650a6c75745360e05e1b",
"assets/assets/exercises/chin-ups-start.webp": "b3addcccd27a535360f248b3cd838532",
"assets/assets/exercises/close-grip-pull-ups-peak.webp": "1e9c4e49b358fe986ab5cab82e1b81a3",
"assets/assets/exercises/dead-hang-main.webp": "8e635de2650b38b49ca525a7fdf06bc7",
"assets/assets/exercises/flexed-arm-hang-main.webp": "614cfc33ab07ceb8045c1739f103c460",
"assets/assets/exercises/hollow-body-hold-main.webp": "a09ca5a6ea151b5342130085d7fbf06a",
"assets/assets/exercises/inverted-row-peak.webp": "a118a70a61e1eb6dcfa5ebbc09750efc",
"assets/assets/exercises/inverted-row-start.webp": "8ee656f6d40a4426f90b47729b690d30",
"assets/assets/exercises/negative-pull-ups-peak.webp": "7e486f37fd1d599807517b14d995f128",
"assets/assets/exercises/negative-pull-ups-start.webp": "6a1149d94e709b7c1cc0d5bf15d621f3",
"assets/assets/exercises/neutral-grip-pull-ups-peak.webp": "80c55378ea91de22be83d93fbcbd60fd",
"assets/assets/exercises/neutral-grip-pull-ups-start.webp": "eea087999feab80a8e075bbe55d6cc6e",
"assets/assets/exercises/pull-up-peak.webp": "c4500d5b2a5eb78317f2d170cae055c6",
"assets/assets/exercises/pull-up-start.webp": "39bbf62b33fa1156dd29d74b8851a351",
"assets/assets/exercises/scapular-pull-ups-peak.webp": "f98f4a6144a6021032a17239db800933",
"assets/assets/exercises/scapular-pull-ups-start.webp": "37ade4374463da85d6bd4b2b70f92bd2",
"assets/assets/exercises/wide-grip-pull-ups-start.webp": "6cb6c28092cddfc3137679aa286f8d69",
"assets/assets/fonts/Commissioner-400.ttf": "a5a8c03b54bd64724ccc25d3e245b22c",
"assets/assets/fonts/Commissioner-500.ttf": "e026ef912aeee7a2bef786a868ad3b1e",
"assets/assets/fonts/Commissioner-700.ttf": "b51eacae41428824275626ed6c5be532",
"assets/assets/fonts/Oswald-500.ttf": "5789b38c2e6f4f3ed0a25e1fb1736486",
"assets/assets/fonts/Oswald-600.ttf": "4cbbdb1dfa03c904c0da533390d7831b",
"assets/assets/textures/paint.jpg": "b75c5127a0ae329af52c37751e378aa8",
"assets/FontManifest.json": "0fc4fc2db84ced4f3ad2137fb0b198b7",
"assets/fonts/MaterialIcons-Regular.otf": "d0301500778a3a80f241732e6dca39d4",
"assets/NOTICES": "ac8e00184ebaebacda7cfa8efcf103da",
"assets/packages/wakelock_plus/assets/no_sleep.js": "7748a45cd593f33280669b29c2c8919a",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"canvaskit/canvaskit.js": "738255d00768497e86aa4ca510cce1e1",
"canvaskit/canvaskit.js.symbols": "74a84c23f5ada42fe063514c587968c6",
"canvaskit/canvaskit.wasm": "9251bb81ae8464c4df3b072f84aa969b",
"canvaskit/chromium/canvaskit.js": "901bb9e28fac643b7da75ecfd3339f3f",
"canvaskit/chromium/canvaskit.js.symbols": "ee7e331f7f5bbf5ec937737542112372",
"canvaskit/chromium/canvaskit.wasm": "399e2344480862e2dfa26f12fa5891d7",
"canvaskit/skwasm.js": "5d4f9263ec93efeb022bb14a3881d240",
"canvaskit/skwasm.js.symbols": "c3c05bd50bdf59da8626bbe446ce65a3",
"canvaskit/skwasm.wasm": "4051bfc27ba29bf420d17aa0c3a98bce",
"canvaskit/skwasm.worker.js": "bfb704a6c714a75da9ef320991e88b03",
"favicon.png": "5dcef449791fa27946b3d35ad8803796",
"flutter.js": "383e55f7f3cce5be08fcf1f3881f585c",
"flutter_bootstrap.js": "c6dcfa528725ef2a60cfa22119a1e4da",
"icons/Icon-192.png": "ac9a721a12bbc803b44f645561ecb1e1",
"icons/Icon-512.png": "96e752610906ba2a93c65f8abe1645f1",
"icons/Icon-maskable-192.png": "c457ef57daa1d16f64b27b786ec2ea3c",
"icons/Icon-maskable-512.png": "301a7604d45b3e739efc881eb04896ea",
"index.html": "5e42800846947fd3520f0bb56b594e7b",
"/": "5e42800846947fd3520f0bb56b594e7b",
"main.dart.js": "041960ecaa65ff56f684d5178118fe38",
"manifest.json": "5a5fa4930daae33f4304800639d94c1d",
"version.json": "690d63a8b259f98b66932c3b6bffd667"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"index.html",
"flutter_bootstrap.js",
"assets/AssetManifest.bin.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}
