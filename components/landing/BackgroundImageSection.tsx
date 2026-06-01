import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface BackgroundImageSectionProps {
  image: string;
  children: ReactNode;
  className?: string;
  innerClassName?: string;
  overlay?: "dark" | "warm" | "dashboard";
}

const overlayMap = {
  dark: "from-black/90 via-[#08080d]/70 to-black/95",
  warm: "from-black/80 via-[#201409]/65 to-[#09090f]/95",
  dashboard: "from-[#050509]/95 via-[#0b1116]/78 to-[#050509]/95",
};

export default function BackgroundImageSection({
  image,
  children,
  className,
  innerClassName,
  overlay = "dark",
}: BackgroundImageSectionProps) {
  return (
    <section
      className={cn("relative overflow-hidden bg-[#08080d]", className)}
      style={{
        backgroundImage: `linear-gradient(135deg, rgba(8,8,13,.96), rgba(8,8,13,.72)), url(${image})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className={cn("absolute inset-0 bg-gradient-to-br", overlayMap[overlay])} />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_15%,rgba(251,191,36,.18),transparent_28%),radial-gradient(circle_at_78%_20%,rgba(16,185,129,.16),transparent_30%)]" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#08080d] to-transparent" />
      <div className={cn("relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8", innerClassName)}>
        {children}
      </div>
    </section>
  );
}
