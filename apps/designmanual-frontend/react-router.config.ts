import type { Config } from "@react-router/dev/config";

export default {
  // Server-side render by default, to enable SPA mode set this to `false`
  ssr: true,
  // Behind CloudFront/ALB the server sees a different request origin than the
  // browser, so React Router's CSRF check would reject all actions without this.
  allowedActionOrigins: ["design.vy.no", "**.design.vy.no"],
} satisfies Config;
