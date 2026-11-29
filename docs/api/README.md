# HTTP API and the Postman collection

`material-asus-router.postman_collection.json` lists every route of the app, grouped by area. It
is generated from the source by `node scripts/build-postman.mjs`, and `tests/postman.test.mjs`
fails when the running app has a route the collection does not list, or when the file is stale.

## Use it

1. Import the collection into Postman.
2. Set `baseUrl` to the app's address, for example `http://198.51.100.2:8790`.
3. Send **POST /api/login** with your app account. Postman keeps the session cookie.
4. Copy `csrf` from the answer into the `csrf` variable. Every request that changes something
   sends it in the `x-csrf` header.

## Check logs and lag

After signing in, send **GET /api/diagnostics**. The response includes the latest 50 router
log lines and one three-packet ping from the router to each of `1.1.1.1` and `8.8.8.8`.
It reports start and finish times, packet counts, loss and minimum, average and maximum
latency in milliseconds. An unavailable reading is marked separately from a measured loss.
A viewer account can use it. An unsigned request returns 401. Concurrent requests or requests
within five seconds of completion return 429. A router must be connected first.

This round does not change settings or update the latency monitor’s history.
For a lag report from a Wi-Fi device, also measure the device-to-router hop on that device.
Use the existing **GET /api/logs?lines=50** to read logs without running any probes.
Keep the authenticated session and log results in a trusted environment. Router logs can
contain private network details. Use HTTPS or a trusted local transport for scripted access.

## What to know

- Changing a router setting is two steps: **POST /api/changes/preview** returns a preview with an
  `id`, then **POST /api/changes/apply** with that `previewId`. A change rated level 1 or more
  needs the four-key confirmation first (see `/api/safety`).
- Viewers can only read; operators can change settings; only the owner manages people, the router
  connection, keys and saved routers.
- No route ever returns a router password or private key.
- **GET /api/unkick** and **POST /api/unkick** need no account: they only read or lift a pause on
  the device that sends the request, and the POST needs the header `x-unkick: 1`.
