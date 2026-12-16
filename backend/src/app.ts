// Express application: security middleware, versioned API routes, docs and error handling.
import cors from "cors";
import express, { Router } from "express";
import rateLimit from "express-rate-limit";
import helmet from "helmet";
import { pinoHttp } from "pino-http";
import swaggerUi from "swagger-ui-express";
import { env } from "./config/env.js";
import { pool } from "./db/client.js";
import { errorHandler, notFoundHandler } from "./middleware/error.js";
import { contactRouter } from "./modules/contact/contact.routes.js";
import { eventsRouter } from "./modules/events/events.routes.js";
import { participationsRouter } from "./modules/participations/participations.routes.js";
import { paymentsRouter } from "./modules/payments/payments.routes.js";
import { mealsRouter } from "./modules/meals/meals.routes.js";
import { mediaRouter } from "./modules/media/media.routes.js";
import { reviewsRouter } from "./modules/reviews/reviews.routes.js";
import { profilesRouter } from "./modules/profiles/profiles.routes.js";
import { transportRouter } from "./modules/transport/transport.routes.js";
import { buildOpenApiDocument } from "./openapi/registry.js";
import { AppError } from "./shared/errors.js";
import { logger } from "./shared/logger.js";

export function createApp() {
  const app = express();
  app.disable("x-powered-by");
  app.set("trust proxy", 1);

  app.use(helmet());
  app.use(cors({ origin: env.FRONTEND_ORIGIN, credentials: false, maxAge: 600 }));
  app.use(express.json({ limit: "100kb" }));
  if (env.NODE_ENV !== "test") app.use(pinoHttp({ logger }));

  if (env.NODE_ENV === "production") {
    app.use(
      "/api",
      rateLimit({
        windowMs: 60_000,
        limit: env.RATE_LIMIT_PER_MINUTE,
        standardHeaders: "draft-8",
        legacyHeaders: false,
        handler: (_req, _res, next) => next(new AppError("RATE_LIMITED", "Too many requests, slow down")),
      }),
    );
  }

  app.get("/health", async (_req, res) => {
    try {
      await pool.query("select 1");
      res.json({ status: "ok" });
    } catch {
      res.status(503).json({ status: "degraded" });
    }
  });

  const api = Router();
  api.use(profilesRouter);
  api.use(eventsRouter);
  api.use(participationsRouter);
  api.use(paymentsRouter);
  api.use(transportRouter);
  api.use(mealsRouter);
  api.use(mediaRouter);
  api.use(reviewsRouter);
  api.use(contactRouter);
  app.use("/api/v1", api);

  if (env.NODE_ENV !== "production") {
    const document = buildOpenApiDocument();
    app.get("/openapi.json", (_req, res) => res.json(document));
    app.use("/docs", helmet({ contentSecurityPolicy: false }), swaggerUi.serve, swaggerUi.setup(document));
  }

  app.use(notFoundHandler);
  app.use(errorHandler);
  return app;
}
