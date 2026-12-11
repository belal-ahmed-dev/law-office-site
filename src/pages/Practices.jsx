import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useLang } from "../i18n.jsx";

export default function Practices() {
  const { t } = useLang();

  useEffect(() => {
    document.title = t("practices.title");
  }, [t]);

  const areas = [1, 2, 3, 4, 5].map((index) => ({
    title: t(`practices.c${index}t`),
    body: t(`practices.c${index}d`),
    items: [t(`practices.c${index}l1`), t(`practices.c${index}l2`), t(`practices.c${index}l3`)]
  }));

  return (
    <>
      <section className="pt-12 md:pt-16">
        <div className="wrap">
          <p className="eyebrow">{t("practices.eyebrow")}</p>
          <h1 className="text-4xl font-bold">{t("practices.h1")}</h1>
          <p className="mt-3 max-w-[60ch] text-lg text-ink/70">{t("practices.lead")}</p>
        </div>
      </section>

      <section className="py-10 md:py-14">
        <div className="wrap grid gap-5 md:grid-cols-2">
          {areas.map((area) => (
            <article key={area.title} className="card">
              <h2 className="font-display text-xl">{area.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-ink/70">{area.body}</p>
              <ul className="mt-4 list-disc space-y-1 ps-5 text-sm text-ink/60">
                {area.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}

          <article className="card border-[#dfd0b3] bg-gold-soft">
            <h2 className="font-display text-xl">{t("practices.c6t")}</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">{t("practices.c6d")}</p>
            <Link to="/contact" className="btn-primary mt-4">
              {t("practices.c6cta")}
            </Link>
          </article>
        </div>
      </section>

      <section className="bg-ink py-14 text-paper">
        <div className="wrap grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <blockquote>
            <p className="font-display text-2xl leading-relaxed md:text-3xl">{t("practices.quote")}</p>
            <footer className="mt-3 text-sm text-paper/60">{t("practices.quoteBy")}</footer>
          </blockquote>
          <div>
            <h2 className="font-display text-2xl text-paper">{t("practices.ctaTitle")}</h2>
            <p className="mt-2 text-paper/70">{t("practices.ctaText")}</p>
            <Link to="/contact" className="btn mt-5 border-gold bg-gold text-[#1b1408] hover:bg-[#bd8f36]">
              {t("practices.cta")}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
