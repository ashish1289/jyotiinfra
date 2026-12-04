import { cn } from "@/lib/utils";

/** Neutral silhouette avatar used in place of director photographs. */
export function PersonIcon({ gender, className }: { gender: "male" | "female"; className?: string }) {
  return (
    <svg viewBox="0 0 120 120" fill="none" aria-hidden className={cn("w-full h-full", className)}>
      {gender === "female" ? (
        <>
          {/* Long hair behind the head and shoulders */}
          <path d="M60 18c-17 0-28 13-28 31v22c0 7-3 12-7 15h70c-4-3-7-8-7-15V49c0-18-11-31-28-31z" fill="currentColor" opacity="0.55" />
          <circle cx="60" cy="47" r="20" fill="currentColor" />
          {/* Fringe */}
          <path d="M40 46c2-14 11-21 20-21s18 7 20 21c-8-1-16-6-20-12-4 6-12 11-20 12z" fill="currentColor" opacity="0.55" />
          <path d="M22 120c0-22 17-37 38-37s38 15 38 37H22z" fill="currentColor" />
          <path d="M50 84l10 14 10-14" stroke="white" strokeOpacity="0.35" strokeWidth="3" strokeLinejoin="round" />
        </>
      ) : (
        <>
          <circle cx="60" cy="45" r="21" fill="currentColor" />
          {/* Short hair */}
          <path d="M39 42c0-14 9-22 21-22s21 8 21 22c-5-6-13-9-21-9s-16 3-21 9z" fill="currentColor" opacity="0.55" />
          <path d="M18 120c0-23 18-38 42-38s42 15 42 38H18z" fill="currentColor" />
          {/* Collar and tie */}
          <path d="M48 83l12 13 12-13" stroke="white" strokeOpacity="0.4" strokeWidth="3" strokeLinejoin="round" />
          <path d="M60 96l-4 6 4 18 4-18z" fill="white" fillOpacity="0.35" />
        </>
      )}
    </svg>
  );
}
