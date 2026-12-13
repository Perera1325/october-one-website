import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { PageHeader } from "@/components/ui/PageHeader";

export default function NotFound() {
  const t = useTranslations("notFound");
  return (<><PageHeader title={t("title")} /><div className="wrap pb-32"><Link href="/" className="btn">{t("back")}</Link></div></>);
}
