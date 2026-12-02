/**
 * Uniform square product photos on white.
 * Background removal (`e_background_removal`) is not applied: it is a paid Cloudinary add-on
 * and this project has no credentials here to confirm the account has it.
 */
export function isCloudinary(url: string): boolean {
  return url.includes("res.cloudinary.com") && url.includes("/upload/");
}

export function cloudinarySquare(url: string, width = 400): string {
  if (!isCloudinary(url)) return url;
  // Trim the pale edge, pad to a square, then a light enhance. Not background removal.
  return url.replace("/upload/", `/upload/e_trim:8,c_pad,b_auto,ar_1:1,w_${width},e_improve,f_auto,q_auto/`);
}

/** Tiny blurred stand-in. One cheap request, used only as a CSS background while the real file loads. */
export function cloudinaryBlur(url: string): string | undefined {
  if (!isCloudinary(url)) return undefined;
  return url.replace("/upload/", "/upload/c_pad,b_white,ar_1:1,w_32,e_blur:200,q_30,f_auto/");
}

export function cloudinarySrcSet(url: string, widths: number[] = [200, 400, 800, 1200]): string | undefined {
  if (!isCloudinary(url)) return undefined;
  return widths.map((w) => `${cloudinarySquare(url, w)} ${w}w`).join(", ");
}

/**
 * Slot for the main product photo: full width of the padded card on a phone,
 * and the left column (about 480px) from the sm breakpoint up.
 * The `100vw` token is what next/image uses to build the width srcset.
 */
export const PRODUCT_IMAGE_SIZES = "(max-width: 640px) 100vw, 480px";

/**
 * Width a phone actually picks from the srcset (about 100vw at 2x).
 * Preload this exact file in the response headers so it starts with the fonts,
 * not after the rest of the HTML arrives.
 */
export const PRODUCT_LCP_WIDTH = 828;

/** next/image loader. The browser asks for a width; Cloudinary picks format and quality. */
export function cloudinaryLoader({ src, width }: { src: string; width: number; quality?: number }): string {
  return cloudinarySquare(src, width);
}
