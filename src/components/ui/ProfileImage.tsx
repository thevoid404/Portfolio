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
      className={`profile-photo-frame relative overflow-hidden rounded-2xl border border-[#DCE7E1] bg-white p-2.5 shadow-[0_18px_42px_-16px_rgba(5,46,36,0.14)] ${className ?? ""}`}
    >
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-[#ECF2EF]">
        {!hasError ? (
          <Image
            src={siteConfig.profile.image}
            alt={siteConfig.profile.alt}
            fill
            priority={priority}
            className="profile-parallax-img scale-110 object-cover object-top transition-transform duration-500 will-change-transform"
            sizes="(max-width: 768px) 100vw, 420px"
            onError={() => setHasError(true)}
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-[#ECF2EF]">
            <span className="text-5xl font-semibold tracking-tight text-[#065F46] sm:text-6xl">
              {initials}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
