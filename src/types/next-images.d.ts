// Lets TypeScript understand `import photo from "...jpg"` even before Next.js has generated
// next-env.d.ts (which is not committed), so a fresh clone type-checks cleanly.
/// <reference types="next/image-types/global" />
