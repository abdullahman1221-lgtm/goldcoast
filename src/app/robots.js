// app/robots.js

export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/admin*",
          "/api*",
        ],
      },
    ],

    sitemap: "https://goldcoasttourisms.com/sitemap.xml",

    host: "https://goldcoasttourisms.com",
  };
}