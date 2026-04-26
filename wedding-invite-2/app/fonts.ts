import { Changa, Kaushan_Script } from "next/font/google";

export const changa = Changa({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

export const kaushan = Kaushan_Script({
  subsets: ["latin"],
  weight: ["400"], // only one weight available
});