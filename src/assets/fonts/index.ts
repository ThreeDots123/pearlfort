import { Montserrat } from "next/font/google";
import localFonts from "next/font/local";

export const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

export const wrightSans = localFonts({
  src: [
    {
      path: "./Wright-Sans-Font-Family/Fontspring-DEMO-wrightdeco-thin.otf",
      weight: "200",
      style: "normal",
    },
    {
      path: "./Wright-Sans-Font-Family/Fontspring-DEMO-wrightdeco-light.otf",
      weight: "300",
      style: "normal",
    },
    {
      path: "./Wright-Sans-Font-Family/Fontspring-DEMO-wrightdeco-regular.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "./Wright-Sans-Font-Family/Fontspring-DEMO-wrightdeco-semibold.otf",
      weight: "500",
      style: "normal",
    },
    {
      path: "./Wright-Sans-Font-Family/Fontspring-DEMO-wrightdeco-bold.otf",
      weight: "600",
      style: "normal",
    },
    {
      path: "./Wright-Sans-Font-Family/Fontspring-DEMO-wrightdeco-extrabold.otf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-heading",
  display: "swap",
});
