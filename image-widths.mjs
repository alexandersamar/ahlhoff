// Widths of the generated WebP variants — shared by next.config.ts (srcset) and scripts/optimize-images.mjs (files).
export const DEVICE_SIZES = [640, 828, 1080, 1440, 1920, 2048];
export const IMAGE_SIZES = [64, 96, 128, 256, 384];
export const IMAGE_WIDTHS = [...IMAGE_SIZES, ...DEVICE_SIZES];
