"use client";
import { useRef } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";

// A sleeve with its record. It spins only while our own audio is really playing; it can also be turned by hand.
export function Vinyl({ title, art, spinning }: { title: string; art: string | null; spinning: boolean }) {
  const u = useTranslations("upcoming");
  const r = useTranslations("release");
  const hand = useRef<HTMLDivElement>(null);
  const drag = useRef<{ from: number; turned: number } | null>(null);
  const total = useRef(0);
  const angle = (e: React.PointerEvent) => {
    const box = e.currentTarget.getBoundingClientRect();
    return (Math.atan2(e.clientY - box.top - box.height / 2, e.clientX - box.left - box.width / 2) * 180) / Math.PI;
  };
  return (
    <div className="vinyl group" data-tilt="6" data-spinning={spinning}>
      <div
        className="vinyl-disc" aria-hidden
        onPointerDown={(e) => { drag.current = { from: angle(e), turned: total.current }; e.currentTarget.setPointerCapture(e.pointerId); }}
        onPointerMove={(e) => { if (!drag.current) return; total.current = drag.current.turned + angle(e) - drag.current.from; hand.current!.style.rotate = `${total.current}deg`; }}
        onPointerUp={() => { drag.current = null; }}
        onPointerCancel={() => { drag.current = null; }}
      >
        <div ref={hand} className="absolute inset-0">
          <div className="vinyl-spin">
            <div className="vinyl-label">
              {art ? <Image src={art} alt="" fill sizes="220px" className="object-cover" /> : <><span /><em>October One</em><span /></>}
            </div>
          </div>
        </div>
        <div className="vinyl-sheen" />
      </div>
      <div className="vinyl-sleeve">
        {art ? (
          <Image src={art} alt={u("cover", { title })} fill sizes="(min-width: 768px) 35vw, 80vw" className="object-cover" />
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-6 p-4 text-center" role="img" aria-label={r("coverSoon", { title })}>
            <span className="h-px w-16 bg-paper transition-[width] duration-500 group-hover:w-28" />
            <span className="title text-3xl md:text-4xl">{title}</span>
            <span className="h-px w-16 bg-paper transition-[width] duration-500 group-hover:w-28" />
          </div>
        )}
      </div>
    </div>
  );
}
