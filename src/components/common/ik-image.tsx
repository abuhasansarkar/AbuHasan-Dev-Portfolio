"use client";

import Image, { type ImageLoaderProps, type ImageProps } from "next/image";
import { getImageKitUrl, isImageKitUrl } from "@/lib/imagekit/url";

const imageKitLoader = ({ src, width, quality }: ImageLoaderProps) => getImageKitUrl(src, { width, quality });

/**
 * next/image that lets ImageKit resize its own files. Sending them through the Next.js
 * optimizer as well would download each original a second time and can time out.
 */
export function IKImage({ src, alt, ...props }: Omit<ImageProps, "src" | "loader"> & { src: string }) {
  return <Image src={src} alt={alt} loader={isImageKitUrl(src) ? imageKitLoader : undefined} {...props} />;
}
