"use client";

import { DownloadButton } from "@/components/DownloadButton";
import { useAttribution } from "@/lib/attribution";
import type { ReactNode } from "react";

const APP_STORE_URL =
  "https://apps.apple.com/us/app/migraine-cast/id6754256278?ppid=49039837-f866-4209-b1b3-4ee7ac306f82&pt=128018759&ct=website_blog&mt=8";
const LOCATION = "blog_footer";

export function BlogConversionCTA({
  slug,
  locale,
  className,
  children,
}: {
  slug: string;
  locale: string;
  className: string;
  children: ReactNode;
}) {
  const attribution = useAttribution();

  return (
    <DownloadButton
      href={APP_STORE_URL}
      target="_self"
      className={className}
      eventName="ios_download_click"
      location={LOCATION}
      eventParams={{
        ...attribution,
        blog_slug: slug,
        path: `/blog/${slug}`,
        locale,
        location: LOCATION,
      }}
    >
      {children}
    </DownloadButton>
  );
}
