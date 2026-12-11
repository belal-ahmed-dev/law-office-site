import { useLang } from "../i18n.jsx";

export default function Footer() {
  const { t } = useLang();

  return (
    <footer className="border-t border-ink-line bg-paper-alt py-9">
      <div className="wrap grid gap-6 text-sm md:grid-cols-3">
        <div>
          <p className="font-display text-lg text-ink">{t("brand.name")}</p>
          <p className="text-xs text-ink/60">{t("footer.note")}</p>
        </div>
        <div>
          <p className="text-xs font-semibold text-ink">{t("footer.address")}</p>
          <p className="text-ink/70">{t("footer.addressValue")}</p>
        </div>
        <div>
          <p className="text-xs font-semibold text-ink">{t("footer.hours")}</p>
          <p className="text-ink/70">{t("footer.hoursValue")}</p>
        </div>
      </div>
    </footer>
  );
}
