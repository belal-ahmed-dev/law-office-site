import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useLang } from "../i18n.jsx";

export default function About() {
  const { t } = useLang();

  useEffect(() => {
    document.title = t("about.title");
  }, [t]);

  const values = [
    { title: t("about.v1t"), body: t("about.v1d") },
    { title: t("about.v2t"), body: t("about.v2d") },
    { title: t("about.v3t"), body: t("about.v3d") }
  ];

  const team = [
    { initial: "م", name: t("about.t1n"), role: t("about.t1r"), body: t("about.t1d") },
    { initial: "س", name: t("about.t2n"), role: t("about.t2r"), body: t("about.t2d") },
    { initial: "ك", name: t("about.t3n"), role: t("about.t3r"), body: t("about.t3d") }
  ];

  return (
    <>
      <section className="pt-12 md:pt-16">
        <div className="wrap">
          <p className="eyebrow">{t("about.eyebrow")}</p>
          <h1 className="text-4xl font-bold">{t("about.h1")}</h1>
          <p className="mt-3 max-w-[60ch] text-lg text-ink/70">{t("about.lead")}</p>
        </div>
      </section>

      <section className="py-10 md:py-14">
        <div className="wrap grid items-start gap-10 lg:grid-cols-[1.3fr_0.7fr]">
          <div>
            <h2 className="font-display text-2xl">{t("about.storyTitle")}</h2>
            <p className="mt-3 text-ink/75">{t("about.story1")}</p>
            <p className="mt-3 text-ink/75">{t("about.story2")}</p>
            <p className="mt-3 text-ink/75">{t("about.story3")}</p>
          </div>
          <aside className="card">
            <h3 className="font-display text-lg">{t("about.valuesTitle")}</h3>
            <ul className="mt-4 space-y-4">
              {values.map((value) => (
                <li key={value.title}>
                  <strong className="block text-sm font-semibold">{value.title}</strong>
                  <span className="text-sm text-ink/60">{value.body}</span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      <section className="border-y border-ink-line bg-paper-alt py-12 md:py-16">
        <div className="wrap">
          <div className="mb-8 max-w-xl">
            <h2 className="text-3xl font-bold">{t("about.teamTitle")}</h2>
            <p className="mt-2 text-ink/70">{t("about.teamLead")}</p>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {team.map((person) => (
              <article key={person.name} className="card">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-gold-soft font-display text-xl text-[#6b4d14]">
                  {person.initial}
                </span>
                <h3 className="mt-3 text-lg font-bold">{person.name}</h3>
                <p className="text-sm text-gold">{person.role}</p>
                <p className="mt-2 text-sm leading-relaxed text-ink/70">{person.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink py-14 text-paper">
        <div className="wrap grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <blockquote>
            <p className="font-display text-2xl leading-relaxed md:text-3xl">{t("about.quote")}</p>
            <footer className="mt-3 text-sm text-paper/60">{t("about.quoteBy")}</footer>
          </blockquote>
          <div>
            <h2 className="font-display text-2xl text-paper">{t("about.ctaTitle")}</h2>
            <p className="mt-2 text-paper/70">{t("about.ctaText")}</p>
            <Link to="/contact" className="btn mt-5 border-gold bg-gold text-[#1b1408] hover:bg-[#bd8f36]">
              {t("about.cta")}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
