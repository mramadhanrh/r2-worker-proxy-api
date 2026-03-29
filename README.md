# r2-worker-proxy-api

Cloudflare Worker that proxies microfrontend `remoteEntry.js` files from R2 based on query parameters.

## API

### `GET /`

Health check. Returns `{ "status": "ok" }`.

### `GET /files?platform=<platform>&appVersion=<version>&module=<module>`

Returns the `remoteEntry.js` file from R2.

**Query params** (all required):

| Param        | Example                     | Description               |
| ------------ | --------------------------- | ------------------------- |
| `platform`   | `web`, `desktop`            | Target platform           |
| `appVersion` | `1.2.0`                     | Application version       |
| `module`     | `cart`, `checkout`, `login` | Microfrontend module name |

**R2 key:** `{platform}/{appVersion}/{module}/remoteEntry.js`

**Example:**

```
GET /files?platform=web&appVersion=1.2.0&module=cart
→ R2 key: web/1.2.0/cart/remoteEntry.js
```

## Development

```bash
bun install
bun run dev        # Start local dev server (wrangler)
```

## Deploy

```bash
bun run deploy     # Deploy to Cloudflare Workers
```

## Project Structure

| File            | Purpose                           |
| --------------- | --------------------------------- |
| `index.ts`      | Hono app with R2 proxy route      |
| `wrangler.toml` | Worker config & R2 bucket binding |
