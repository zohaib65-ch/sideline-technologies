import localFont from "next/font/local";

/** Self-hosted Nohemi, shared by both language layouts and the 404 page. */
export const nohemi = localFont({
  src: [
    { path: "../app/fonts/Nohemi-Regular.woff2", weight: "400", style: "normal" },
    { path: "../app/fonts/Nohemi-Medium.woff2", weight: "500", style: "normal" },
    { path: "../app/fonts/Nohemi-SemiBold.woff2", weight: "600", style: "normal" },
    { path: "../app/fonts/Nohemi-Bold.woff2", weight: "700", style: "normal" },
    { path: "../app/fonts/Nohemi-ExtraBold.woff2", weight: "800", style: "normal" },
  ],
  variable: "--font-nohemi",
  display: "swap",
});
