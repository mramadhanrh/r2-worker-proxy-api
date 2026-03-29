import { Hono } from "hono";

type Bindings = {
  STORAGE_MF: R2Bucket;
};

const app = new Hono<{ Bindings: Bindings }>();

app.get("/", (c) => {
  return c.json({ status: "ok" });
});

app.get("/files", async (c) => {
  const platform = c.req.query("platform");
  const appVersion = c.req.query("appVersion");
  const module = c.req.query("module");

  if (!platform || !appVersion || !module) {
    return c.json(
      {
        error: "Missing required query params: platform, appVersion, module",
      },
      400,
    );
  }

  const key = `${platform}/${appVersion}/${module}/remoteEntry.js`;
  const object = await c.env.STORAGE_MF.get(key);

  if (!object) {
    return c.json({ error: "Object not found", key }, 404);
  }

  c.header("Content-Type", "application/javascript");
  c.header("ETag", object.httpEtag);

  return c.body(object.body);
});

export default app;
