import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const ns = require("../dist/server.cjs") as Record<string, any>;
const app = ns.app ?? ns.default?.app ?? ns.default;

export default app;
