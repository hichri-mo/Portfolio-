/** Template divider: thin gradient lines on both sides of a black pill. */
export function SectionPill({ label }: { label: string }) {
  return (
    <div className="flex items-center w-full" aria-hidden>
      <div className="flex-1 h-px bg-linear-to-r from-transparent from-5% via-border via-95% to-transparent" />
      <div className="border bg-primary z-10 rounded-xl px-4 py-1">
        <span className="text-primary-foreground text-sm font-medium">{label}</span>
      </div>
      <div className="flex-1 h-px bg-linear-to-l from-transparent from-5% via-border via-95% to-transparent" />
    </div>
  );
}

/** Small round logo with a monogram fallback. */
export function LogoMark({ src, name }: { src?: string; name: string }) {
  const initials = name
    .split(/[\s\-–]+/)
    .filter((w) => /^[A-Za-zÀ-ÿ]/.test(w))
    .slice(0, 2)
    .map((w) => w[0]!.toUpperCase())
    .join("");

  if (src) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt=""
        className="size-10 p-1 border rounded-full shadow ring-2 ring-border overflow-hidden object-contain flex-none bg-card"
      />
    );
  }
  return (
    <div
      aria-hidden
      className="size-10 border rounded-full shadow ring-2 ring-border bg-muted flex-none flex items-center justify-center text-xs font-semibold text-muted-foreground"
    >
      {initials}
    </div>
  );
}
