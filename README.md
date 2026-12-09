# Kovex starter

A small Kovex app you can copy: a notes API with one schema, one error, OpenAPI docs and a Dockerfile.

Click **Use this template**, or clone it, then:

```sh
pnpm install
pnpm dev          # http://127.0.0.1:3000, reloads when you save
pnpm test         # three tests, no socket
pnpm build        # one bundled file in dist/
docker build -t notes . && docker run -p 3000:3000 notes
```

Try it:

```sh
curl -X POST localhost:3000/notes -H 'content-type: application/json' -d '{"title":"hello"}'
curl -X POST localhost:3000/notes -H 'content-type: application/json' -d '{"title":""}'   # 422, refused before the handler
curl localhost:3000/notes/missing                                                     # 404, NOTE_NOT_FOUND
```

Open http://127.0.0.1:3000/docs for Swagger UI in development.

Where things are: `src/app.ts` is the whole app. `test/app.test.ts` uses `inject`, so no port is opened. `Dockerfile` builds with `kovex build` and runs the bundle without dependencies.

Docs: https://kovex-io.github.io. Kovex is pre-alpha; the API can change between 0.x releases.
