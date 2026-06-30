import localFont from "next/font/local";

export const iranYekan = localFont({
  src: [
    {
      path: "./fonts/iran-yekan/iranyekanweblight.woff2",
      weight: "300",
      style: "normal",
    },
    {
      path: "./fonts/iran-yekan/iranyekanweblight(fanum).woff2",
      weight: "300",
      style: "normal",
    },
    {
      path: "./fonts/iran-yekan/iranyekanweblight(fanum).woff",
      weight: "300",
      style: "normal",
    },
    {
      path: "./fonts/iran-yekan/iranyekanwebregular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/iran-yekan/iranyekanwebregular.woff",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/iran-yekan/iranyekanwebregular(fanum).woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/iran-yekan/iranyekanwebbold.woff2",
      weight: "700",
      style: "normal",
    },
    {
      path: "./fonts/iran-yekan/iranyekanwebbold(fanum).woff2",
      weight: "700",
      style: "normal",
    },
  ],
  display: "swap",
  variable: "--font-iran-yekan",
});
