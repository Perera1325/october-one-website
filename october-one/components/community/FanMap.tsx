import { getLocale, getTranslations } from "next-intl/server";
import { countryName, countryPoints, fanMapConfigured, fanTotals } from "@/lib/fans";
import { FanForm } from "./FanForm";

const SMALL = 5; // exact numbers are shown only from here up, so single visitors don't stand out

export async function FanMap() {
  const locale = await getLocale();
  const t = await getTranslations("fans");
  const open = fanMapConfigured();
  const position = new Map(countryPoints.map(([code, x, y]) => [code, [x, y]]));
  const rows = (await fanTotals())
    .filter((r) => position.has(r.country))
    .map((r) => ({ ...r, name: countryName(r.country, locale) }))
    .sort((a, b) => (b.total >= SMALL ? b.total : 0) - (a.total >= SMALL ? a.total : 0) || a.name.localeCompare(b.name, locale));
  const countries = countryPoints.map(([code]) => [code, countryName(code, locale)] as [string, string]).sort((a, b) => a[1].localeCompare(b[1], locale));
  const count = (n: number) => (n < SMALL ? t("few", { max: SMALL }) : String(n));

  return (
    <section id="fan-map" aria-labelledby="fan-title" className="wrap border-t border-line py-section">
      <h2 id="fan-title" className="heading reveal text-4xl md:text-5xl">{t("title")}</h2>
      <p className="mt-4 max-w-xl text-mute">{t("intro")}</p>
      <svg viewBox="0 20 1000 400" role="img" aria-label={t("mapLabel", { count: rows.length })} className="mt-10 h-auto w-full">
        <image href="/world.svg" width="1000" height="500" />
        {rows.map((r) => {
          const [x, y] = position.get(r.country)!;
          const size = r.total < SMALL ? 4 : Math.min(4 + Math.log2(r.total) * 2, 22);
          return (
            <g key={r.country}>
              <circle cx={x} cy={y} r={size * 2.4} fill="#ff4a5c" opacity=".18" />
              <circle cx={x} cy={y} r={size} fill="#ff4a5c"><title>{r.name}</title></circle>
            </g>
          );
        })}
      </svg>
      <div className="mt-12 grid gap-12 md:grid-cols-2 md:gap-16">
        <div>
          {rows.length ? (
            <ul className="border-t border-line">
              {rows.map((r) => <li key={r.country} className="flex justify-between gap-4 border-b border-line py-3"><span>{r.name}</span><span className="text-mute">{count(r.total)}</span></li>)}
            </ul>
          ) : <p className="text-lg text-mute">{open ? t("empty") : t("emptyClosed")}</p>}
          <p className="mt-4 text-sm text-mute">{t("honest")}</p>
        </div>
        <div>
          <h3 className="heading mb-6 text-3xl">{t("formTitle")}</h3>
          <FanForm countries={countries} open={open} />
        </div>
      </div>
    </section>
  );
}
