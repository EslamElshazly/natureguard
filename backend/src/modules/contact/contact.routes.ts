// Contact form and newsletter sign-up. Both are public, so they are limited per visitor.
import { Router } from "express";
import rateLimit from "express-rate-limit";
import { z } from "zod";
import { env } from "../../config/env.js";
import { db } from "../../db/client.js";
import { contactMessages, newsletterSubscribers } from "../../db/schema.js";
import { body, validate } from "../../middleware/validate.js";
import { doc } from "../../openapi/registry.js";
import { AppError } from "../../shared/errors.js";
import { sendData } from "../../shared/http.js";

export const contactRouter = Router();
const tag = "Contact";

const limitPerVisitor = rateLimit({
  windowMs: 10 * 60_000,
  limit: 5,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  skip: () => env.NODE_ENV === "test",
  handler: (_req, _res, next) => next(new AppError("RATE_LIMITED", "Too many messages, please try again in a few minutes")),
});

const email = z.string().trim().toLowerCase().email().max(254);

export const contactBody = z
  .object({
    name: z.string().trim().min(2).max(100),
    email,
    subject: z.string().trim().min(2).max(150),
    message: z.string().trim().min(5).max(3000),
  })
  .strict();

export const newsletterBody = z.object({ email }).strict();

const received = z.object({ received: z.literal(true) });

doc({ method: "post", path: "/contact", tag, summary: "Send a message through the contact form", body: contactBody, response: received, status: 201, errors: ["VALIDATION_ERROR", "RATE_LIMITED"] });
contactRouter.post("/contact", limitPerVisitor, validate({ body: contactBody }), async (req, res) => {
  await db.insert(contactMessages).values(body(req, contactBody));
  sendData(res, { received: true }, 201);
});

doc({ method: "post", path: "/newsletter", tag, summary: "Join the newsletter list. Repeating an address is not an error.", body: newsletterBody, response: received, status: 201, errors: ["VALIDATION_ERROR", "RATE_LIMITED"] });
contactRouter.post("/newsletter", limitPerVisitor, validate({ body: newsletterBody }), async (req, res) => {
  await db.insert(newsletterSubscribers).values(body(req, newsletterBody)).onConflictDoNothing();
  sendData(res, { received: true }, 201);
});
