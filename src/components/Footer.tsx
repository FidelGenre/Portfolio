"use client";

import boxIcon from "@/assets/boxicon.png";
import { useLang } from "@/i18n/LanguageContext";

const contactLinks = [
  { label: "Email", href: "mailto:trabajosfidel4@gmail.com" },
  { label: "Phone", href: "tel:+543426102734" },
  { label: "LinkedIn", href: "https://linkedin.com/in/fidelgenre" },
  { label: "GitHub", href: "https://github.com/FidelGenre" },
  { label: "Instagram", href: "https://www.instagram.com/fidelgenre" },
];

export default function Footer() {
  const { t } = useLang();

  return (
    <footer id="contact" className="relative border-t border-[rgba(156,163,175,0.2)] bg-[#141414] px-6 pb-8 pt-12 md:px-8">
      {/* línea de acento superior */}
      <div className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,#6b7280,#9ca3af,transparent)]" />

      <div className="mx-auto max-w-[1400px]">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div>
            <div className="flex items-center gap-2 transition-transform duration-300 hover:scale-105">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={boxIcon.src}
                alt="Fidel Genre logo"
                className="h-[38px] w-[38px] object-contain drop-shadow-[0_2px_6px_rgba(255,255,255,0.1)]"
              />
              <span className="text-lg font-bold text-white">Fidel Genre</span>
            </div>
            <p className="mt-3 max-w-xs text-sm text-[#9ca3af]">{t.contact.subtitle}</p>
          </div>

          <div className="flex flex-wrap gap-x-8 gap-y-3 md:justify-end">
            {contactLinks.map((l) => (
              <a
                key={l.label}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-[#9ca3af] transition-colors duration-300 hover:text-white"
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>

        <div className="my-8 h-px bg-[linear-gradient(90deg,transparent,rgba(156,163,175,0.3),transparent)]" />

        <div className="text-center">
          <p className="m-0 text-sm text-[#6b7280]">{t.footer.rights}</p>
        </div>
      </div>
    </footer>
  );
}
