import type { NextConfig } from "next";

// The site is fully static, so it is built as a static export (`out/`) and
// served by Cloudflare Workers static assets (see wrangler.jsonc).
// - Canonical URL shape: no trailing slash. "/path/" -> "/path" is enforced at
//   the edge by `html_handling: "drop-trailing-slash"`.
// - Legacy WordPress / retired-route redirects live in legacy-redirects.mjs and
//   are compiled to public/_redirects before each build.
// - www -> apex is handled by the separate worker in cloudflare/www-redirect.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: false,
  images: {
    // No image optimization server on static hosting. Unsplash URLs already
    // carry explicit w/q/auto=format params, and local images are served as-is.
    unoptimized: true,
  },
};

export default nextConfig;
