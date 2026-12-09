import Image from "next/image";

type MediaProps = {
  src: string;
  alt?: string;
  className?: string;
  rounded?: string;
  width?: number;
  height?: number;
  objectCover?: boolean;
};

export function CaseImage({
  src,
  alt = "",
  className = "",
  rounded = "rounded-[12px]",
  width = 3840,
  height = 2160,
}: MediaProps) {
  return (
    <div
      className={`w-full overflow-hidden border border-neutral-200 ${rounded} ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        className="h-auto w-full"
        sizes="(min-width: 1000px) 1200px, (min-width: 810px) calc(100vw - 48px), calc(100vw - 32px)"
      />
    </div>
  );
}

export function CaseVideo({
  src,
  className = "",
  rounded = "rounded-sm",
  objectCover = false,
}: MediaProps) {
  return (
    <div className={`w-full overflow-hidden ${rounded} ${className}`}>
      <video
        src={src}
        className={
          objectCover ? "size-full object-cover" : "h-auto w-full"
        }
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
      />
    </div>
  );
}
