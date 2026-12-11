import { useEffect, useState } from "react";
import { useLang } from "../i18n.jsx";

const emptyForm = { name: "", phone: "", topic: "", message: "" };

function normalisePhone(value) {
  const arabic = "٠١٢٣٤٥٦٧٨٩";
  const latin = value.replace(/[٠-٩]/g, (digit) => String(arabic.indexOf(digit)));
  let digits = latin.replace(/[^\d+]/g, "");

  if (digits.startsWith("+20")) digits = "0" + digits.slice(3);
  else if (digits.startsWith("0020")) digits = "0" + digits.slice(4);

  return digits;
}

export default function Contact() {
  const { t } = useLang();
  const [values, setValues] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  useEffect(() => {
    document.title = t("contact.title");
  }, [t]);

  function update(field, value) {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const found = {};

    if (values.name.trim().length < 3) found.name = t("form.errName");
    if (!/^0[0-9]{8,10}$/.test(normalisePhone(values.phone))) found.phone = t("form.errPhone");
    if (!values.topic) found.topic = t("form.errTopic");
    if (values.message.trim().length < 15) found.message = t("form.errMessage");

    setErrors(found);

    if (Object.keys(found).length > 0) {
      document.getElementById(Object.keys(found)[0])?.focus();
      return;
    }

    setSending(true);
    window.setTimeout(() => {
      setSending(false);
      setSent(true);
    }, 500);
  }

  function reset() {
    setValues(emptyForm);
    setErrors({});
    setSent(false);
    document.getElementById("name")?.focus();
  }

  const topics = [t("practices.c1t"), t("practices.c2t"), t("practices.c3t"), t("practices.c4t"), t("practices.c5t")];

  return (
    <>
      <section className="pt-12 md:pt-16">
        <div className="wrap">
          <p className="eyebrow">{t("contact.eyebrow")}</p>
          <h1 className="text-4xl font-bold">{t("contact.h1")}</h1>
          <p className="mt-3 max-w-[60ch] text-lg text-ink/70">{t("contact.lead")}</p>
        </div>
      </section>

      <section className="py-10 md:py-14">
        <div className="wrap grid items-start gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          {sent ? (
            <div className="border border-[#dfd0b3] bg-gold-soft p-7" aria-live="polite">
              <h2 className="font-display text-xl">{t("contact.successTitle")}</h2>
              <p className="mt-2 text-sm text-ink-soft">{t("contact.successText")}</p>
              <button type="button" onClick={reset} className="btn-ghost mt-5 w-full">
                {t("contact.again")}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="card">
              <div className="mb-4">
                <label htmlFor="name" className="field-label">
                  {t("contact.name")}
                </label>
                <input
                  id="name"
                  type="text"
                  autoComplete="name"
                  className={`field-input ${errors.name ? "border-red-700 bg-red-50/50" : ""}`}
                  value={values.name}
                  onChange={(event) => update("name", event.target.value)}
                  aria-invalid={Boolean(errors.name)}
                />
                {errors.name && <p className="mt-1.5 text-sm text-red-700">{errors.name}</p>}
              </div>

              <div className="mb-4">
                <label htmlFor="phone" className="field-label">
                  {t("contact.phone")}
                </label>
                <input
                  id="phone"
                  type="tel"
                  dir="ltr"
                  autoComplete="tel"
                  placeholder="01xxxxxxxxx"
                  className={`field-input ${errors.phone ? "border-red-700 bg-red-50/50" : ""}`}
                  value={values.phone}
                  onChange={(event) => update("phone", event.target.value)}
                  aria-invalid={Boolean(errors.phone)}
                />
                {errors.phone && <p className="mt-1.5 text-sm text-red-700">{errors.phone}</p>}
              </div>

              <div className="mb-4">
                <label htmlFor="topic" className="field-label">
                  {t("contact.topic")}
                </label>
                <select
                  id="topic"
                  className={`field-input ${errors.topic ? "border-red-700 bg-red-50/50" : ""}`}
                  value={values.topic}
                  onChange={(event) => update("topic", event.target.value)}
                  aria-invalid={Boolean(errors.topic)}
                >
                  <option value="">{t("contact.topicPlaceholder")}</option>
                  {topics.map((topic) => (
                    <option key={topic} value={topic}>
                      {topic}
                    </option>
                  ))}
                </select>
                {errors.topic && <p className="mt-1.5 text-sm text-red-700">{errors.topic}</p>}
              </div>

              <div className="mb-4">
                <label htmlFor="message" className="field-label">
                  {t("contact.message")}
                </label>
                <textarea
                  id="message"
                  rows="5"
                  className={`field-input resize-y ${errors.message ? "border-red-700 bg-red-50/50" : ""}`}
                  value={values.message}
                  onChange={(event) => update("message", event.target.value)}
                  aria-invalid={Boolean(errors.message)}
                />
                {errors.message && <p className="mt-1.5 text-sm text-red-700">{errors.message}</p>}
              </div>

              <button type="submit" className="btn-primary w-full" disabled={sending}>
                {sending ? "..." : t("contact.submit")}
              </button>
              <p className="mt-3.5 text-sm text-ink/60">{t("contact.formNote")}</p>
            </form>
          )}

          <aside className="card">
            <h2 className="font-display text-lg">{t("contact.infoTitle")}</h2>
            <dl className="mt-4 space-y-3.5 text-sm">
              <div>
                <dt className="text-xs text-ink/60">{t("footer.address")}</dt>
                <dd className="mt-0.5 font-medium">{t("footer.addressValue")}</dd>
              </div>
              <div>
                <dt className="text-xs text-ink/60">{t("contact.phoneLabel")}</dt>
                <dd className="mt-0.5 font-medium">
                  <a href="tel:+20200000000" dir="ltr" className="underline-offset-4 hover:underline">
                    02 0000 0000
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-xs text-ink/60">{t("contact.emailLabel")}</dt>
                <dd className="mt-0.5 font-medium">
                  <a href="mailto:office@example.com" dir="ltr" className="underline-offset-4 hover:underline">
                    office@example.com
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-xs text-ink/60">{t("footer.hours")}</dt>
                <dd className="mt-0.5 font-medium">{t("footer.hoursValue")}</dd>
              </div>
            </dl>
            <a
              href="https://www.google.com/maps/search/?api=1&query=شارع+شريف+وسط+البلد+القاهرة"
              target="_blank"
              rel="noopener"
              className="btn-ghost mt-5 w-full"
            >
              {t("contact.map")}
            </a>
          </aside>
        </div>
      </section>
    </>
  );
}
