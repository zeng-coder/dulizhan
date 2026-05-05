import type { Metadata } from "next";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@independent-store/shared";

export function createPageTitle(title: string) {
  return `${title} | ${SITE_NAME}`;
}

export function createMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  return {
    title: createPageTitle(title),
    description,
    alternates: {
      canonical: `${SITE_URL}${path}`,
    },
    openGraph: {
      title: createPageTitle(title),
      description,
      url: `${SITE_URL}${path}`,
      siteName: SITE_NAME,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: createPageTitle(title),
      description,
    },
  };
}

export const defaultDescription = SITE_DESCRIPTION;
