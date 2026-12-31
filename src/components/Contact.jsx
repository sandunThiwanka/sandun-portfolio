import { useState } from "react";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { useContent } from "../context/ContentContext";
import Button from "./Button";
import { Reveal, SectionHeader } from "./Reveal";

const INITIAL_FORM = { name: "", email: "", message: "" };

/**
 * Front-end only contact section with placeholder details, social links,
 * and an interactive client-side message preview / mailto helper.
 */
export default function Contact() {
  const { content, addMessage } = useContent();
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);

  const { eyebrow, title, description, detailsLabels, form } = content.contact;
  const { email, phone, location } = content.site;

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    addMessage(formData);
    setSubmitted(true);
  };

  const handleReset = () => {
    setFormData(INITIAL_FORM);
    setSubmitted(false);
  };

  const mailtoHref = `mailto:${email}?subject=${encodeURIComponent(
    `Portfolio Inquiry from ${formData.name || "Visitor"}`
  )}&body=${encodeURIComponent(
    `${formData.message}\n\nReply to: ${formData.email}`
  )}`;

  const contactMethods = [
    {
      label: detailsLabels.email,
      value: email,
      href: `mailto:${email}`,
      Icon: Mail,
    },
    {
      label: detailsLabels.phone,
      value: phone,
      href: `tel:${phone.replace(/\s+/g, "")}`,
      Icon: Phone,
    },
    {
      label: detailsLabels.location,
      value: location,
      href: null,
      Icon: MapPin,
    },
  ];

  const inputClasses =
    "mt-2 w-full rounded-2xl border border-text/[0.1] bg-bg px-4 py-3.5 text-[15px] text-text placeholder:text-text/35 transition-colors focus:border-accent focus:outline-none";

  return (
    <section
      id="contact" style={{ overflowWrap: "anywhere" }}
      className="border-t border-text/[0.08] px-4 py-20 sm:px-6 lg:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeader eyebrow={eyebrow} title={title}>
          <p className="text-[15px] leading-relaxed text-text/70 sm:text-[17px]">
            {description}
          </p>
        </SectionHeader>

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Contact details & socials */}
          <Reveal className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-[24px] border border-text/[0.08] bg-text/[0.04] p-7 sm:p-9">
              <div className="space-y-6">
                {contactMethods.map(({ label, value, href, Icon }) => (
                  <div key={label} className="flex items-start gap-4">
                    <span
                      className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-text/[0.08] bg-accent/15 text-accent"
                      aria-hidden="true"
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wider text-text/50">
                        {label}
                      </p>
                      {href ? (
                        <a
                          href={href}
                          className="mt-1 block font-heading text-lg font-semibold text-text transition-colors hover:text-accent"
                        >
                          {value}
                        </a>
                      ) : (
                        <p className="mt-1 font-heading text-lg font-semibold text-text">
                          {value}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-10 border-t border-text/[0.08] pt-7">
                <p className="text-xs font-medium uppercase tracking-wider text-text/50">
                  {detailsLabels.socials}
                </p>
                <div className="mt-4 flex flex-wrap gap-2.5">
                  {content.socials.map((social) => (
                    <a
                      key={social.label}
                      href={social.url}
                      className="inline-flex items-center gap-1.5 rounded-full border border-text/[0.1] bg-text/[0.03] px-4 py-2 text-sm font-medium text-text/80 transition-all duration-200 hover:border-accent/60 hover:bg-accent/15 hover:text-text"
                    >
                      <span>{social.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          {/* Front-end only contact form */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="rounded-[24px] border border-text/[0.08] bg-text/[0.04] p-7 sm:p-9">
              {submitted ? (
                <div className="space-y-5 py-6">
                  <span className="inline-flex rounded-full bg-accent/20 px-4 py-1.5 font-heading text-xs font-semibold text-accent">
                    {form.successTitle}
                  </span>
                  <p className="text-base leading-relaxed text-text/80">
                    {form.successBody}{" "}
                    <a
                      href={`mailto:${email}`}
                      className="font-semibold text-accent underline underline-offset-4"
                    >
                      {email}
                    </a>
                    .
                  </p>
                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    <Button href={mailtoHref} variant="primary">
                      {form.mailtoLabel}
                    </Button>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="rounded-full border border-text/[0.14] px-5 py-3 text-sm font-medium text-text/80 transition-colors hover:border-text/40 hover:text-text"
                    >
                      {form.resetLabel}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-medium text-text/80"
                      >
                        {form.nameLabel}
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder={form.namePlaceholder}
                        className={inputClasses}
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-medium text-text/80"
                      >
                        {form.emailLabel}
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder={form.emailPlaceholder}
                        className={inputClasses}
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-medium text-text/80"
                    >
                      {form.messageLabel}
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      required
                      value={formData.message}
                      onChange={handleChange}
                      placeholder={form.messagePlaceholder}
                      className={inputClasses}
                    />
                  </div>

                  <div className="pt-2">
                    <Button type="submit" variant="primary">
                      {form.submitLabel}
                    </Button>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
