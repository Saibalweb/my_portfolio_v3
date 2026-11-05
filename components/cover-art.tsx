import { cn } from "@/lib/utils";

const palettes = [
  "bg-preview text-accent-foreground",
  "bg-accent text-accent-foreground",
  "bg-portrait text-portrait-foreground",
  "bg-secondary text-secondary-foreground",
] as const;

function getSeed(value: string) {
  let hash = 0;
  for (let index = 0; index < value.length; index += 1) {
    hash = (hash * 31 + value.charCodeAt(index)) % 997;
  }
  return hash;
}

function getInitials(value: string) {
  const words = value.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return "SK";
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return words
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();
}

export function CoverArt({
  seed,
  label,
  kicker,
  className,
}: {
  seed: string;
  label: string;
  kicker?: string;
  className?: string;
}) {
  const palette = palettes[getSeed(seed) % palettes.length];

  return (
    <div
      aria-hidden="true"
      className={cn(
        "relative flex items-center justify-center overflow-hidden",
        palette,
        className,
      )}
    >
      <span className="absolute -top-12 -right-10 size-44 rounded-full border border-current opacity-20" />
      <span className="absolute -top-4 right-16 size-28 rounded-full border border-current opacity-10" />
      <span className="absolute -bottom-16 -left-10 size-44 rounded-full border border-current opacity-10" />
      {kicker && (
        <span className="absolute top-4 left-4 max-w-[70%] truncate text-[10px] font-semibold tracking-[0.18em] uppercase opacity-70">
          {kicker}
        </span>
      )}
      <span className="relative font-heading text-[clamp(38px,15vw,64px)] leading-none font-bold tracking-[-0.06em] opacity-80">
        {getInitials(label)}
      </span>
    </div>
  );
}
