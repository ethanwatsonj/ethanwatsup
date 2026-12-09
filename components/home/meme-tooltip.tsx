"use client";

import { animate } from "motion";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";

const STICKERS = [
  {
    src: "/framer/kyeH4hB39DDdXwz6SIc4HGZFyOk.png",
    layout: { left: 152, top: 6 },
    initial: { x: -48, y: 7, rotate: 0 },
    animate: { x: 0, y: 0, rotate: -15 },
  },
  {
    src: "/framer/tNL8wXLHoXRJuTtrVaTagGEPNQo.png",
    layout: { left: "50%", top: "53%", transform: "translate(-50%, -50%)" as const },
    initial: null,
    animate: null,
  },
  {
    src: "/framer/7p1hTI9sxAOZaYwVXUPxrQ4dECY.png",
    layout: { left: 48, top: 6 },
    initial: { x: 48, y: 7, rotate: 0 },
    animate: { x: 0, y: 0, rotate: 15 },
  },
] as const;

const CRED_SPRING = { type: "spring" as const, bounce: 0.2, delay: 0, duration: 0.4 };
const MEME_TWEEN = {
  type: "tween" as const,
  delay: 0,
  duration: 0.4,
  ease: [0.44, 0, 0.56, 1] as const,
};

export function MemeTooltip({ children }: { children: ReactNode }) {
  const triggerRef = useRef<HTMLSpanElement>(null);
  const tipRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [coords, setCoords] = useState({ left: 0, top: 0 });
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const place = useCallback(() => {
    const trigger = triggerRef.current;
    if (!trigger) return;
    const rect = trigger.getBoundingClientRect();
    setCoords({
      left: rect.left + rect.width / 2 - 120,
      top: rect.bottom + 8,
    });
  }, []);

  useEffect(() => {
    if (!open) return;
    place();
    const onScroll = () => place();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [open, place]);

  useEffect(() => {
    const tip = tipRef.current;
    if (!open || !tip) return;

    const imgs = [...tip.querySelectorAll<HTMLElement>("img[data-sticker]")];
    imgs.forEach((img, i) => {
      const spec = STICKERS[i];
      if (!spec?.initial) return;
      img.style.transform = `translate(${spec.initial.x}px, ${spec.initial.y}px) rotate(${spec.initial.rotate}deg)`;
    });

    const runs = [
      animate(tip, { opacity: [0, 1] }, CRED_SPRING),
      ...imgs.flatMap((img, i) => {
        const spec = STICKERS[i];
        if (!spec?.animate || !spec.initial) return [];
        return [
          animate(
            img,
            {
              x: [spec.initial.x, spec.animate.x],
              y: [spec.initial.y, spec.animate.y],
              rotate: [spec.initial.rotate, spec.animate.rotate],
            },
            MEME_TWEEN,
          ),
        ];
      }),
    ];

    return () => runs.forEach((a) => a.stop());
  }, [open]);

  return (
    <span
      ref={triggerRef}
      id="g2l1wv"
      className="inline-block origin-center will-change-transform"
      onPointerEnter={() => {
        place();
        setOpen(true);
      }}
      onPointerLeave={() => setOpen(false)}
    >
      {children}
      {mounted && open
        ? createPortal(
            <div
              ref={tipRef}
              role="dialog"
              className="pointer-events-none fixed z-50 h-[60px] w-[240px] overflow-hidden rounded-[10px]"
              style={{ left: coords.left, top: coords.top, opacity: 0 }}
            >
              {STICKERS.map((spec, index) => (
                <img
                  key={spec.src}
                  data-sticker={index}
                  src={spec.src}
                  alt=""
                  width={40}
                  height={40}
                  className="absolute h-10 w-10 rounded-md object-contain shadow-[0_1px_4px_#00000026]"
                  style={{
                    zIndex: index + 1,
                    left:
                      typeof spec.layout.left === "number"
                        ? `${spec.layout.left}px`
                        : spec.layout.left,
                    top:
                      typeof spec.layout.top === "number"
                        ? `${spec.layout.top}px`
                        : spec.layout.top,
                    transform:
                      "transform" in spec.layout ? spec.layout.transform : undefined,
                  }}
                />
              ))}
            </div>,
            document.body,
          )
        : null}
    </span>
  );
}
