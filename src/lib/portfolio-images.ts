/** Public delivery folder holding the uploaded portfolio originals. */
const IMAGEKIT_PORTFOLIO = "https://ik.imagekit.io/abuhasansarkar/Developer-Portfolio";

export const portfolioImage = (fileName: string) => `${IMAGEKIT_PORTFOLIO}/${fileName}`;

/** Covers delivered by ImageKit. Projects not listed here use the bundled cover in public/. */
export const uploadedCovers: Record<string, string> = {
  "oxford-leadership": portfolioImage("oxford-leadership.avif"),
};

const uploadedCoverUrls = new Set(Object.values(uploadedCovers));

/** Website collages drawn at 4:3, shown uncropped. */
export function isCollageCover(url: string) {
  return url.startsWith("/covers/") || uploadedCoverUrls.has(url);
}

/** Paths of images shipped with the site, now or previously, rather than uploaded through the admin. */
export function isBundledImage(url: string) {
  return ["/demo/", "/case-studies/", "/creatiqo/", "/covers/", "/projects/"].some(folder => url.startsWith(folder));
}
