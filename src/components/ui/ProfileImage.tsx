"use client";

import { useState } from "react";
import Image from "next/image";
import { siteConfig } from "@/config/site-data";

const initials = siteConfig.name
  .split(" ")
  .map((part) => part[0])
  .join("")
  .slice(0, 2)
  .toUpperCase();

type ProfileImageProps = {
  className?: string;
  priority?: boolean;
};

export function ProfileImage({ className, priority = false }: ProfileImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={`profile-photo-frame relative overflow-hidden rounded-2xl border border-[#DCE7E1] bg-white p-1.5 dark:border-[#243B31] dark:bg-[#0F1814] dark:bg-gradient-to-b dark:from-[#131F1A] dark:to-[#0C1411] dark:shadow-[inset_0_1px_0_0_rgba(167,243,208,0.13),0_18px_42px_-16px_rgba(0,0,0,0.85)] ${className ?? ""}`}
    >
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-[#F1F6F3] dark:bg-[#050807]">
        {!hasError ? (
          <Image
            src={siteConfig.profile.image}
            alt={siteConfig.profile.alt}
            fill
            priority={priority}
            className="profile-parallax-img scale-110 object-cover object-center transition-transform duration-500 will-change-transform"
            sizes="(max-width: 768px) 100vw, 420px"
            onError={() => setHasError(true)}
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-[#F1F6F3] dark:bg-[#0C1310]">
            <span className="text-5xl font-semibold tracking-tight text-[#065F46] sm:text-6xl dark:text-[#34D399]">
              {initials}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
