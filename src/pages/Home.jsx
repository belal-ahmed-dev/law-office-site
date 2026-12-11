import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useLang } from "../i18n.jsx";

export default function Home() {
  const { t } = useLang();

  useEffect(() => {
    document.title = t("home.title");
  }, [t]);

  const stats = [
    { value: "+320", label: t("home.stat1") },
    { value: "+15", label: t("home.stat2") },
    { value: "+40", label: t("home.stat3") }
  ];

  const reasons = [
    { number: "01", title: t("home.why1t"), body: t("home.why1d") },
    { number: "02", title: t("home.why2t"), body: t("home.why2d") },
    { number: "03", title: t("home.why3t"), body: t("home.why3d") }
  ];

  return (
    <>
      <section className="py-12 md:py-20">
        <div className="wrap grid items-start gap-12 lg:grid-cols-[1.25fr_0.75fr]">
          <div>
            <p className="eyebrow">{t("home.eyebrow")}</p>
            <h1 className="max-w-[20ch] text-4xl font-bold md:text-5xl">{t("home.h1")}</h1>
            <p className="mt-4 max-w-[56ch] text-lg leading-relaxed text-ink/70">{t("home.lead")}</p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link to="/contact" className="btn-primary">
                {t("home.cta1")}
              </Link>
              <Link to="/practices" className="btn-ghost">
                {t("home.cta2")}
              </Link>
            </div>

            <dl className="mt-9 grid max-w-md grid-cols-3 gap-6 border-t border-ink-line pt-6">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <dd className="font-display text-3xl leading-tight">{stat.value}</dd>
                  <dt className="mt-1 text-xs text-ink/60">{stat.label}</dt>
                </div>
              ))}
            </dl>
          </div>

          <aside className="card">
            <h2 className="font-display text-lg">{t("home.panelTitle")}</h2>
            <ul className="mt-3">
              {[t("home.panel1"), t("home.panel2"), t("home.panel3"), t("home.panel4")].map((item) => (
                <li key={item} className="border-b border-ink-line py-2.5 text-sm font-medium">
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-ink/60">{t("home.panelNote")}</p>
            <Link to="/contact" className="btn-primary mt-4 w-full">
              {t("home.panelCta")}
            </Link>
          </aside>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="wrap">
          <div className="mb-8 max-w-xl">
            <h2 className="text-3xl font-bold">{t("home.whyTitle")}</h2>
            <p className="mt-2 text-ink/70">{t("home.whyLead")}</p>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {reasons.map((reason) => (
              <article key={reason.number} className="card">
                <span className="font-display text-2xl text-gold">{reason.number}</span>
                <h3 className="mt-2 text-lg font-bold">{reason.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/70">{reason.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink py-14 text-paper">
        <div className="wrap grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <blockquote>
            <p className="font-display text-2xl leading-relaxed md:text-3xl">{t("home.quote")}</p>
            <footer className="mt-3 text-sm text-paper/60">{t("home.quoteBy")}</footer>
          </blockquote>
          <div>
            <h2 className="font-display text-2xl text-paper">{t("home.ctaTitle")}</h2>
            <p className="mt-2 text-paper/70">{t("home.ctaText")}</p>
            <Link to="/contact" className="btn mt-5 border-gold bg-gold text-[#1b1408] hover:bg-[#bd8f36]">
              {t("home.cta3")}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
