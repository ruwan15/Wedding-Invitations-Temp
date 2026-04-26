import { Changa, Kaushan_Script, Racing_Sans_One, Host_Grotesk } from "next/font/google";

export const changa = Changa({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

export const kaushan = Kaushan_Script({
  subsets: ["latin"],
  weight: ["400"], // only one weight available
});

export const racing = Racing_Sans_One({
  subsets: ["latin"],
  weight: ["400"], // only one weight
});

export const host = Host_Grotesk({
  subsets: ["latin"],
  weight: ["400"],
  style: ["italic"], // 👈 IMPORTANT
});