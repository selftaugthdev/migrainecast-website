"use client";

import { ReactNode } from "react";
import { trackEvent } from "@/lib/analytics";

export function DownloadButton({
  href,
  className,
  location,
  children,
  eventName = "download_click",
  eventParams,
  target = "_blank",
}: {
  href: string;
  className: string;
  location: string;
  children: ReactNode;
  eventName?: string;
  eventParams?: Record<string, string | undefined>;
  target?: "_blank" | "_self";
}) {
  function handleClick() {
    trackEvent(eventName, {
      event_category: "engagement",
      event_label: location,
      ...eventParams,
    });
  }

  return (
    <a
      href={href}
      target={target}
      rel={target === "_blank" ? "noopener noreferrer" : undefined}
      className={className}
      onClick={handleClick}
    >
      {children}
    </a>
  );
}
