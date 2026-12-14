"use client";

import { DownloadButton } from "@/components/DownloadButton";
import { useAttribution } from "@/lib/attribution";

const APP_STORE_URL = "https://apps.apple.com/us/app/migraine-cast/id6754256278?ppid=49039837-f866-4209-b1b3-4ee7ac306f82";
const LOCATION = "blog_food_weather_callout";

export function FoodWeatherTrackingCallout({ locale }: { locale: string }) {
  const attribution = useAttribution();

  return (
    <aside aria-labelledby="food-weather-callout-heading" className="not-prose my-8 rounded-2xl border border-[#8b7cf6]/25 bg-[#eeebff] p-5 text-[#292562] sm:p-7">
      <h2 id="food-weather-callout-heading" className="font-display text-xl leading-snug sm:text-2xl">
        Dinner, a pressure drop, then a migraine?
      </h2>
      <p className="mt-3 text-base leading-relaxed text-[#403b79]">
        Write down three times: when you ate, when the weather changed, and when symptoms started. Compare a few entries, including days when you felt fine.
      </p>
      <DownloadButton
        href={APP_STORE_URL}
        eventName="ios_download_click"
        location={LOCATION}
        eventParams={{ path: "/blog/foods-that-trigger-migraines", location: LOCATION, locale, ...attribution }}
        className="mt-4 inline-flex min-h-11 items-center rounded-full bg-[#4b3cc4] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#392ca5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#392ca5]"
      >
        Track migraines alongside weather on iPhone
      </DownloadButton>
    </aside>
  );
}
