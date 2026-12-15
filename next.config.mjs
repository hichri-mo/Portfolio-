import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // GitHub Pages only serves static files: `next build` writes the site to out/
  output: "export",
  // /en/ is written as en/index.html, which GitHub Pages serves directly
  trailingSlash: true,
  experimental: {
    // src/app/global-not-found.tsx becomes 404.html
    globalNotFound: true,
  },
};

export default withNextIntl(nextConfig);
