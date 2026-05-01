import { Changa, Kaushan_Script, Racing_Sans_One, Host_Grotesk, Cuprum, Boogaloo, Arimo,Inter, Playfair_Display} from "next/font/google";

export const changa = Changa({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

export const kaushan = Kaushan_Script({
  subsets: ["latin"],
  weight: ["400"],
});

export const racing = Racing_Sans_One({
  subsets: ["latin"],
  weight: ["400"], 
});

export const host = Host_Grotesk({
  subsets: ["latin"],
  weight: ["400"],
  style: ["italic"], 
});

export const cuprum = Cuprum({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

export const boogaloo = Boogaloo({
  subsets: ["latin"],
  weight: ["400"], 
});

export const arimo = Arimo({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  style: ["normal", "italic"],
});

export const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["700", "800"],
});