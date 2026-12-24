import Image from "next/image";

type MediaProps = {
  src: string;
  alt?: string;
  className?: string;
  width?: number;
  height?: number;
};

export function CaseImage({
  src,
  alt = "",
  className = "",
  width = 3840,
  height = 2160,
  bordered = true,
  sizes = "(min-width: 1000px) 1100px, (min-width: 810px) calc(100vw - 48px), calc(100vw - 32px)",
}: MediaProps & { bordered?: boolean; sizes?: string }) {
  return (
    <div
      className={`w-full ${bordered ? "overflow-hidden rounded-sm border border-neutral-200" : ""} ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        className="h-auto w-full"
        sizes={sizes}
      />
    </div>
  );
}

export function CaseVideo({ src, className = "" }: MediaProps) {
  return (
    <div
      className={`w-full overflow-hidden rounded-sm border border-neutral-200 ${className}`}
    >
      <video
        src={src}
        className="h-auto w-full"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
      />
    </div>
  );
}

export function ArrowDown({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 30 37"
      className={`h-4 w-3.5 shrink-0 fill-neutral-400 ${className}`}
    >
      <path d="M13.2 0h3.6v26.2l9.4-9.4 2.5 2.5L15 37 1.3 19.3l2.5-2.5 9.4 9.4V0Z" />
    </svg>
  );
}
