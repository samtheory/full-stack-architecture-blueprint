import { healthResponseSchema } from "@marketplace/contracts";
import { Hono } from "hono";
import { cors } from "hono/cors";
import { createListingModule } from "./modules/listing/public";

export type CreateAppDeps = {
  corsOrigin: string;
  // db?: Db;  // added in step 03
};

export function createApp(deps: CreateAppDeps) {
  const app = new Hono();

  app.use("*", cors({ origin: [deps.corsOrigin] }));

  app.get("/health", (c) => {
    const body = healthResponseSchema.parse({
      ok: true,
      service: "market-place-server",
    });
    return c.json(body);
  });

  app.route("/v1/listings", createListingModule());

  return app;
}