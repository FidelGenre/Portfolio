"use client";

import { useState, useRef, useEffect, type ReactNode, type MouseEvent as ReactMouseEvent } from "react";
import type { IconType } from "react-icons";
import {
  SiSpring,
  SiNestjs,
  SiPostgresql,
  SiNextdotjs,
  SiReact,
  SiTypescript,
  SiJavascript,
  SiNodedotjs,
  SiSocketdotio,
  SiHtml5,
  SiTailwindcss,
  SiDocker,
  SiGithub,
  SiVercel,
  SiFlydotio,
  SiStripe,
  SiShopify,
  SiSupabase,
  SiExpo,
  SiCursor,
  SiPostman,
  SiFigma,
} from "react-icons/si";
import { DiJava, DiCss3Full, DiAws } from "react-icons/di";
import { FaRobot } from "react-icons/fa6";
import aboutImage from "@/assets/aboutImage.jpg";
import yocopiaImage from "@/assets/yocopia.jpg";
import { useLang } from "@/i18n/LanguageContext";

type SkillItem = { name: string; Icon: IconType };

const skillItems: SkillItem[] = [
  { name: "JAVA", Icon: DiJava },
  { name: "SpringBoot", Icon: SiSpring },
  { name: "NestJS", Icon: SiNestjs },
  { name: "PostgreSQL", Icon: SiPostgresql },
  { name: "Next.js", Icon: SiNextdotjs },
  { name: "React", Icon: SiReact },
  { name: "React Native", Icon: SiReact },
  { name: "TypeScript", Icon: SiTypescript },
  { name: "JavaScript", Icon: SiJavascript },
  { name: "Node.js", Icon: SiNodedotjs },
  { name: "Socket.IO", Icon: SiSocketdotio },
  { name: "HTML5", Icon: SiHtml5 },
  { name: "CSS3", Icon: DiCss3Full },
  { name: "Tailwind CSS", Icon: SiTailwindcss },
  { name: "AWS", Icon: DiAws },
  { name: "Docker", Icon: SiDocker },
  { name: "Git/GitHub", Icon: SiGithub },
  { name: "Vercel", Icon: SiVercel },
  { name: "Fly.io", Icon: SiFlydotio },
  { name: "Stripe", Icon: SiStripe },
  { name: "Shopify", Icon: SiShopify },
  { name: "Supabase", Icon: SiSupabase },
  { name: "Expo", Icon: SiExpo },
  { name: "AI Integration", Icon: FaRobot },
  { name: "Cursor", Icon: SiCursor },
  { name: "Postman", Icon: SiPostman },
  { name: "Figma", Icon: SiFigma },
];

// Carrusel en filas: cada fila es una tira infinita (los items duplicados
// una vez) que se desliza sola de lado a lado, filas alternas en sentido
// contrario y a velocidad distinta. Se pausa la fila entera al pasar el
// mouse. Los bordes se desvanecen con una máscara en vez de cortar en seco.
const skillRows: SkillItem[][] = [
  skillItems.slice(0, 9),
  skillItems.slice(9, 18),
  skillItems.slice(18, 27),
];

function SkillPill({ item }: { item: SkillItem }) {
  return (
    <div className="flex shrink-0 items-center gap-2.5 rounded-full border border-[rgba(156,163,175,0.3)] bg-[rgba(156,163,175,0.05)] px-5 py-3 transition-all duration-300 hover:border-[rgba(229,231,235,0.7)] hover:bg-[rgba(156,163,175,0.16)] hover:shadow-[0_8px_20px_rgba(0,0,0,0.25)]">
      <item.Icon className="h-5 w-5 shrink-0 text-[#9ca3af] transition-colors duration-300" />
      <span className="whitespace-nowrap text-sm font-semibold text-[#d1d5db]">{item.name}</span>
    </div>
  );
}

// El movimiento automático es una animación CSS pura (@keyframes infinita,
// no depende de ningún cálculo en JS, nunca se puede "trabar"). El arrastre
// con mouse es el patrón clásico "click and drag to scroll" (mousedown en la
// fila agrega listeners de mousemove/mouseup en window, moviendo scrollLeft
// de a incrementos). Para que arrastrar se sienta infinito (nunca llega a
// una punta), el contenido está triplicado y un handler de scroll reacomoda
// en silencio la posición un "tercio" para atrás/adelante apenas se acerca
// a cualquiera de los dos bordes — el mismo truco sirve para el swipe
// nativo en touch/celular, que no pasa por JS en absoluto.
function SkillRow({ items, reverse, duration }: { items: SkillItem[]; reverse: boolean; duration: number }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    el.scrollLeft = el.scrollWidth / 3;
  }, []);

  function handleScroll() {
    const el = containerRef.current;
    if (!el) return;
    const setWidth = el.scrollWidth / 3;
    if (setWidth <= 0) return;
    if (el.scrollLeft < setWidth * 0.5) el.scrollLeft += setWidth;
    else if (el.scrollLeft > setWidth * 1.5) el.scrollLeft -= setWidth;
  }

  function handleMouseDown(e: ReactMouseEvent<HTMLDivElement>) {
    const el = containerRef.current;
    if (!el) return;
    e.preventDefault();
    let lastX = e.clientX;

    function handleMouseMove(ev: MouseEvent) {
      if (!el) return;
      el.scrollLeft -= ev.clientX - lastX;
      lastX = ev.clientX;
    }
    function handleMouseUp() {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    }
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);
  }

  return (
    <div
      ref={containerRef}
      className="skill-row relative cursor-grab select-none overflow-x-auto overflow-y-hidden active:cursor-grabbing"
      style={{
        maskImage: "linear-gradient(to right, transparent, black 6%, black 94%, transparent)",
        WebkitMaskImage: "linear-gradient(to right, transparent, black 6%, black 94%, transparent)",
        scrollbarWidth: "none",
      }}
      onMouseDown={handleMouseDown}
      onScroll={handleScroll}
    >
      <div
        className={`skill-row-anim w-max ${reverse ? "skill-row-anim-reverse" : ""}`}
        style={{ animationDuration: `${duration}s` }}
      >
        <div className="flex gap-4">
          {[...items, ...items, ...items].map((item, i) => (
            <SkillPill key={`${item.name}-${i}`} item={item} />
          ))}
        </div>
      </div>
    </div>
  );
}

const skillRowDurations = [34, 28, 40];

function SkillsCarousel({ title }: { title: string }) {
  return (
    <div>
      <h3 className="text-gradient-gray relative mb-10 text-center text-2xl font-bold after:absolute after:-bottom-3 after:left-1/2 after:h-1 after:w-20 after:-translate-x-1/2 after:rounded-sm after:bg-[linear-gradient(90deg,#6b7280,#9ca3af)]">
        {title}
      </h3>

      <div className="flex flex-col gap-5">
        {skillRows.map((row, rowIndex) => (
          <SkillRow key={rowIndex} items={row} reverse={rowIndex % 2 === 1} duration={skillRowDurations[rowIndex]} />
        ))}
      </div>
    </div>
  );
}

export default function About() {
  const { t, lang } = useLang();
  const [photoRevealed, setPhotoRevealed] = useState(false);
  const isTouchRef = useRef(false);

  const services: { icon: ReactNode; title: string; subtitle: string }[] = [
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
          <circle cx="9" cy="9" r="2" />
          <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
        </svg>
      ),
      title: "Frontend",
      subtitle: t.about.developer,
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
          <line x1="8" y1="21" x2="16" y2="21" />
          <line x1="12" y1="17" x2="12" y2="21" />
        </svg>
      ),
      title: "Backend",
      subtitle: t.about.developer,
    },
  ];

  return (
    <section
      id="about"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#1a1a1a] py-8"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,rgba(160,160,160,0.08)_0%,transparent_50%),radial-gradient(circle_at_80%_80%,rgba(140,140,140,0.08)_0%,transparent_50%)]" />

      <div className="relative z-[1] mx-auto w-full max-w-[1200px] px-8">
        <h2 className="text-gradient-gray m-0 mb-8 text-center text-3xl font-bold leading-tight md:text-4xl">
          {t.about.title}
        </h2>

        <div className="mb-16 mt-8 grid items-center gap-16 [grid-template-columns:1.2fr_0.8fr] max-[980px]:grid-cols-1 max-[980px]:gap-10 max-[980px]:text-center">
          <div className="text-left max-[980px]:text-center">
            <p className="mb-[1.6rem] text-lg leading-[1.75] text-[#b8bec7]">
              {t.about.p1}
            </p>
            <p className="mb-[1.6rem] text-lg leading-[1.75] text-[#b8bec7]">
              {t.about.p2}
            </p>
            <p className="mb-[1.6rem] text-lg leading-[1.75] text-[#b8bec7]">
              {t.about.p3}
            </p>

            <div className="mt-[2.2rem] flex justify-center">
              <a
                href={lang === "es" ? "https://drive.google.com/file/d/1GJtmny2KZMevUNk820W0MsTHfv5NdBVN/view?usp=sharing" : "https://drive.google.com/file/d/1wypxYLYjgCDqSiCPV99myi5o2cn415ZZ/view?usp=sharing"}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t.about.viewCV}
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border-2 border-[#4b5563] bg-transparent px-6 py-3 font-semibold text-white transition-all hover:border-white hover:bg-[rgba(255,255,255,0.1)]"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M6 2a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6H6z" />
                </svg>
                {t.about.viewCV}
              </a>
            </div>
          </div>

          <div className="flex justify-center">
            <div
              className="group relative max-w-[480px] overflow-hidden rounded-[25px] shadow-[0_25px_50px_rgba(0,0,0,0.15)] transition-all duration-[400ms] hover:-translate-y-[15px] hover:scale-[1.02] hover:shadow-[0_35px_70px_rgba(0,0,0,0.2)] max-[980px]:mx-auto"
              onTouchStart={() => { isTouchRef.current = true; setPhotoRevealed((v) => !v); }}
              onMouseEnter={() => { if (!isTouchRef.current) setPhotoRevealed(true); }}
              onMouseLeave={() => { if (!isTouchRef.current) setPhotoRevealed(false); }}
            >
              <div className="absolute inset-0 z-[1] bg-[linear-gradient(135deg,rgba(0,0,0,0.1),rgba(255,255,255,0.15))] transition-opacity duration-300 group-hover:opacity-0" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={aboutImage.src} alt="About me" className="block h-auto w-full" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={yocopiaImage.src}
                alt="Fidel Genre"
                className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${photoRevealed ? "opacity-100" : "opacity-0"}`}
              />
            </div>
          </div>
        </div>

        {/* Overview */}
        <section className="mx-[-2rem] mt-8 py-14">
          <div className="mx-auto max-w-[1200px] px-8">
            <div className="mx-auto mb-12 max-w-[900px] text-center">
              <span className="mb-2 block text-sm font-semibold text-[#9ca3af]">
                {t.about.introduction}
              </span>
              <h2 className="text-gradient-gray m-0 mb-4 text-center text-3xl font-bold leading-tight md:text-4xl">
                {t.about.overviewTitle}
              </h2>
              <p className="mx-auto max-w-[800px] text-center text-lg leading-[1.7] text-[#d1d5db]">
                {t.about.overviewDescription}
              </p>
            </div>

            <div className="mt-9 grid grid-cols-2 gap-4 sm:gap-8 sm:[grid-template-columns:repeat(auto-fit,minmax(250px,1fr))]">
              {services.map((service, index) => (
                <div
                  key={index}
                  className="group relative overflow-hidden rounded-[20px] border border-[rgba(156,163,175,0.25)] bg-[linear-gradient(165deg,rgba(45,45,45,0.9),rgba(28,28,28,0.9))] px-4 py-6 text-center backdrop-blur-[10px] transition-all duration-300 hover:-translate-y-[10px] hover:border-[rgba(156,163,175,0.55)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.25)] sm:px-8 sm:py-9"
                >
                  <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-[radial-gradient(ellipse_at_top,rgba(156,163,175,0.14),transparent_70%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                  <div className="relative mx-auto mb-[0.9rem] flex h-14 w-14 items-center justify-center rounded-full bg-[linear-gradient(135deg,rgba(156,163,175,0.5),rgba(75,85,99,0.4))] p-[1.5px] transition-transform duration-300 group-hover:scale-110 sm:mb-[1.3rem] sm:h-20 sm:w-20">
                    <div className="flex h-full w-full items-center justify-center rounded-full bg-[#232323] [&_svg]:h-7 [&_svg]:w-7 [&_svg]:text-[#9ca3af] [&_svg]:transition-colors [&_svg]:duration-300 group-hover:[&_svg]:text-white sm:[&_svg]:h-10 sm:[&_svg]:w-10">
                      {service.icon}
                    </div>
                  </div>
                  <h3 className="relative mb-[0.35rem] text-base font-bold text-white sm:text-xl">
                    {service.title}
                  </h3>
                  <p className="relative m-0 text-sm text-[#9ca3af] sm:text-base">{service.subtitle}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Skills */}
        <div className="mb-20 mt-12">
          <SkillsCarousel title={`${t.about.technologies} & ${t.about.tools}`} />
        </div>
      </div>

      <style>{`
        @keyframes skillRowScrollLeft { from { transform: translateX(0); } to { transform: translateX(-33.3333%); } }
        @keyframes skillRowScrollRight { from { transform: translateX(-33.3333%); } to { transform: translateX(0); } }
        .skill-row-anim {
          animation-name: skillRowScrollLeft;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
        }
        .skill-row-anim-reverse { animation-name: skillRowScrollRight; }
        .skill-row::-webkit-scrollbar { display: none; width: 0; height: 0; }
      `}</style>
    </section>
  );
}
