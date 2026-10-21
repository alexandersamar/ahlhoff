/** Card surface of the homepage (Leistungen / steps): white → white 60%, blue gradient stroke, glass blur. */
export const CARD = "relative bg-linear-to-b from-white to-white/60 shadow-3 stroke-gradient-blue backdrop-blur-glass";

/**
 * Size steps of the homepage hero buttons (Hero.tsx), for the first-screen buttons of the sub-pages (PageHero):
 * 1420 = Button md; 1180: 24 / 23 side padding; 960: 15/20 text, 50 high, 16 / 15 padding; 660: 18/30, 24 / 23 padding;
 * phones: 16/20, 50 high, 30 / 29 padding (outline: 1px border inside).
 */
export const HERO_BUTTON =
  "max-lg:px-[30px] max-xl:text-[15px] max-xl:leading-[20px] max-md:text-[16px] md:max-lg:px-[24px] md:max-lg:text-[18px] md:max-lg:leading-[30px] lg:max-xl:px-[16px] xl:max-2xl:px-[24px]";
export const HERO_BUTTON_OUTLINE =
  "max-lg:px-[29px] max-xl:text-[15px] max-xl:leading-[20px] max-md:text-[16px] md:max-lg:px-[23px] md:max-lg:text-[18px] md:max-lg:leading-[30px] lg:max-xl:px-[15px] xl:max-2xl:px-[23px]";
