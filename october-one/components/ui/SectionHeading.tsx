import { Link } from "@/i18n/navigation";
import type { StaticPathname } from "@/i18n/routing";

export function SectionHeading({ id, title, href, action }: { id: string; title: string; href: StaticPathname; action: string }) {
  return (
    <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-line pb-5">
      <h2 id={id} className="heading reveal text-4xl md:text-5xl">{title}</h2>
      <Link href={href} className="text-link">{action}</Link>
    </div>
  );
}
