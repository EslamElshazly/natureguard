// Vercel entry (Express framework preset): exports the compiled Express app.
// Run `npm run build` before `vercel deploy`; dist/ is uploaded as-is.
// Vercel's Express preset only accepts an entry file that imports express itself.
import "express";
import { createApp } from "./dist/app.js";

export default createApp();
