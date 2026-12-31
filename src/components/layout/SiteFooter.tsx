import { Link } from "@tanstack/react-router";
import {
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Twitter,
  Youtube,
  ArrowUpRight,
  ChevronUp,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const socials = [
  { label: "Instagram", href: "https://instagram.com", Icon: Instagram, brandColor: "#E1306C" },
  { label: "Facebook", href: "https://facebook.com", Icon: Facebook, brandColor: "#1877F2" },
  { label: "LinkedIn", href: "https://linkedin.com", Icon: Linkedin, brandColor: "#0A66C2" },
  { label: "X", href: "https://x.com", Icon: Twitter, brandColor: "#0F1419" },
  { label: "YouTube", href: "https://youtube.com", Icon: Youtube, brandColor: "#FF0000" },
];

export function SiteFooter({ revealed: externalRevealed }: { revealed?: boolean } = {}) {
  const footerRef = useRef<HTMLElement>(null);
  const scrollStopTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [isScrolling, setIsScrolling] = useState(false);
  const [isFooterVisible, setIsFooterVisible] = useState(false);

  const effectiveRevealed = externalRevealed !== undefined ? externalRevealed : isFooterVisible;

  // Track scroll position for Scroll-to-Top button and lightweight footer fade
  useEffect(() => {
    let ticking = false;

    const checkScroll = () => {
      const scrollY = window.scrollY || window.pageYOffset;
      setShowScrollTop(scrollY > 280);

      const footerEl = footerRef.current;
      const canvasEl = document.querySelector(".site-main-canvas") as HTMLElement | null;

      if (footerEl) {
        const totalHeight = document.documentElement.scrollHeight;
        const viewportHeight = window.innerHeight;

        if (totalHeight <= viewportHeight + 100) {
          setIsFooterVisible(true);
          ticking = false;
          return;
        }

        if (canvasEl) {
          const canvasRect = canvasEl.getBoundingClientRect();
          setIsFooterVisible(canvasRect.bottom <= viewportHeight - 30);
        } else {
          const footerHeight = footerEl.offsetHeight || 600;
          const remainingScroll = totalHeight - viewportHeight - scrollY;
          setIsFooterVisible(remainingScroll < footerHeight - 40);
        }
      }

      ticking = false;
    };

    const handleScrollOrResize = () => {
      if (scrollStopTimerRef.current) {
        clearTimeout(scrollStopTimerRef.current);
      }
      setIsScrolling(true);
      scrollStopTimerRef.current = setTimeout(() => {
        setIsScrolling(false);
      }, 350);

      if (!ticking) {
        window.requestAnimationFrame(checkScroll);
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScrollOrResize, { passive: true });
    window.addEventListener("resize", handleScrollOrResize, { passive: true });
    checkScroll();

    return () => {
      if (scrollStopTimerRef.current) {
        clearTimeout(scrollStopTimerRef.current);
      }
      window.removeEventListener("scroll", handleScrollOrResize);
      window.removeEventListener("resize", handleScrollOrResize);
    };
  }, []);

  const scrollToTop = () => {
    const lenis = (window as any).lenis;
    if (lenis) {
      lenis.scrollTo(0, {
        duration: 1.1,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  // Measure footer height dynamically and update --footer-height CSS variable
  useEffect(() => {
    const el = footerRef.current;
    if (!el) return;

    const updateHeight = () => {
      if (!footerRef.current) return;
      const h = footerRef.current.offsetHeight || footerRef.current.getBoundingClientRect().height;
      if (h > 0) {
        document.documentElement.style.setProperty("--footer-height", `${Math.ceil(h)}px`);
      }
    };

    updateHeight();
    const rafId = requestAnimationFrame(updateHeight);
    const timer = setTimeout(updateHeight, 250);

    const ro = new ResizeObserver(updateHeight);
    ro.observe(el);
    window.addEventListener("resize", updateHeight);
    window.addEventListener("orientationchange", updateHeight);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(timer);
      ro.disconnect();
      window.removeEventListener("resize", updateHeight);
      window.removeEventListener("orientationchange", updateHeight);
    };
  }, []);

  const FAST_EASE = [0.16, 1, 0.3, 1] as const;

  return (
    <>
      <footer
        ref={footerRef}
        className="relative w-full min-h-[85vh] lg:min-h-[92vh] flex flex-col justify-between overflow-hidden bg-[#18181B] dark:bg-[#121214] text-[#CCCCCC] border-t border-white/10 dark:border-white/5 pointer-events-auto"
      >
        {/* ── 1. Architectural Campus Ambient Background (Smooth CSS Fade) ── */}
        <div
          className={`pointer-events-none absolute inset-0 z-0 flex items-end justify-center select-none overflow-hidden transition-opacity duration-500 ease-out ${
            effectiveRevealed ? "opacity-100" : "opacity-0"
          }`}
          aria-hidden="true"
        >
          <img
            src="/logos/msajce-campus-footer.png"
            alt="MSAJCE Campus Building"
            className="w-full h-auto max-h-[340px] sm:max-h-[420px] md:h-full md:max-h-none max-w-[1920px] object-contain object-bottom opacity-40 sm:opacity-45 pointer-events-none select-none origin-bottom"
          />
          {/* Directional gradient: darker at top behind text links, revealing building architecture across middle and bottom */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#18181B] via-[#18181B]/75 to-transparent sm:from-[#18181B]/95 sm:via-[#18181B]/50 sm:to-transparent dark:from-[#121214] dark:via-[#121214]/75 dark:to-transparent sm:dark:from-[#121214]/95 sm:dark:via-[#121214]/50 sm:dark:to-transparent pointer-events-none" />
          {/* Radial vignette to give extra crisp contrast directly behind the link columns */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(0,0,0,0.55)_0%,transparent_75%)] pointer-events-none" />
        </div>

        {/* ── Main Grid (Lightweight Smooth Fade) ── */}
        <div
          className={`relative z-10 mx-auto w-full max-w-[1440px] grid grid-cols-12 gap-8 px-4 sm:px-6 md:px-8 xl:px-12 py-12 md:py-16 lg:py-20 transition-opacity duration-500 ease-out ${
            effectiveRevealed ? "opacity-100" : "opacity-0"
          }`}
        >
          {/* ── Col 1: Brand & Contact Info ── */}
          <div className="col-span-12 lg:col-span-4 flex flex-col justify-between">
            {/* Top Brand Logo & Description */}
            <div>
              <Link to="/" className="inline-block group focus:outline-none" aria-label="MSAJCE Home">
                <svg
                  className="h-16 sm:h-20 md:h-22 lg:h-24 w-auto text-white transition-transform duration-300 group-hover:scale-[1.01] drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]"
                  viewBox="30 20 670 190"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <rect x="30" y="30" width="500" height="1.5" fill="currentColor" />
                  <text
                    x="30"
                    y="95"
                    fontFamily="Georgia,'Times New Roman',serif"
                    fontWeight="700"
                    fontSize="52"
                    fill="currentColor"
                    letterSpacing="4"
                  >
                    MSAJ<tspan fontSize="66">C</tspan>EA
                  </text>
                  <text
                    x="34"
                    y="130"
                    fontFamily="Georgia,'Times New Roman',serif"
                    fontWeight="400"
                    fontSize="20"
                    fill="currentColor"
                    letterSpacing="6"
                  >
                    MOHAMED SATHAK A.J. COLLEGE
                  </text>
                  <text
                    x="120"
                    y="160"
                    fontFamily="Georgia,'Times New Roman',serif"
                    fontWeight="400"
                    fontSize="20"
                    fill="currentColor"
                    letterSpacing="6"
                  >
                    OF ENGINEERING &amp; ARCHITECTURE
                  </text>
                </svg>
              </Link>

              <p className="mt-4 max-w-md text-sm leading-relaxed text-stone-300 font-sans drop-shadow-[0_1px_3px_rgba(0,0,0,0.95)]">
                An autonomous-spirited engineering campus on Chennai's OMR IT corridor. Empowering the
                next generation of innovators with industry-aligned education, cutting-edge facilities,
                and global perspectives.
              </p>
            </div>

            {/* Contact Details (Address, Phone, Email) */}
            <div
              className="mt-6 flex flex-col items-start gap-3.5 text-sm text-stone-300 drop-shadow-[0_1px_3px_rgba(0,0,0,0.95)]"
            >
              <a
                href="https://maps.google.com/?q=Mohamed+Sathak+A.J.+College+of+Engineering"
                target="_blank"
                rel="noreferrer"
                className="group flex items-start gap-3 text-stone-300 hover:text-rose-400 dark:hover:text-rose-300 transition-colors text-left"
              >
                <MapPin
                  size={18}
                  className="mt-0.5 shrink-0 text-rose-400 group-hover:text-rose-300 transition-colors drop-shadow"
                />
                <span className="leading-relaxed">
                  34, Rajiv Gandhi Salai (OMR),
                  <br />
                  IT Highway, Siruseri, Egattur,
                  <br />
                  Chennai, Tamil Nadu 603103
                </span>
              </a>

              <div className="flex flex-wrap items-center gap-3">
                <Phone size={18} className="shrink-0 text-rose-400 drop-shadow" />
                <span className="flex items-center gap-2">
                  <a href="tel:+914427470000" className="text-stone-300 hover:text-rose-400 dark:hover:text-rose-300 transition-colors">
                    +91 44 2747 0000
                  </a>
                  <span className="text-white/40">/</span>
                  <a href="tel:+914427470001" className="text-stone-300 hover:text-rose-400 dark:hover:text-rose-300 transition-colors">
                    +91 44 2747 0001
                  </a>
                </span>
              </div>

              <a
                href="mailto:admissions@msajce.edu.in"
                className="group flex items-center gap-3 text-stone-300 hover:text-rose-400 dark:hover:text-rose-300 transition-colors"
              >
                <Mail
                  size={18}
                  className="shrink-0 text-rose-400 group-hover:text-rose-300 transition-colors drop-shadow"
                />
                <span>admissions@msajce.edu.in</span>
              </a>
            </div>
          </div>

          {/* ── Section 1: Governance ── */}
          <div className="col-span-6 sm:col-span-3 lg:col-span-2">
            <h3 className="text-sm font-black uppercase tracking-[0.2em] text-rose-400 dark:text-rose-400 font-oswald mb-4 drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]">
              Governance
            </h3>
            <ul className="space-y-3 text-sm text-stone-300 font-sans font-medium drop-shadow-[0_1px_3px_rgba(0,0,0,0.95)]">
              {[
                { to: "/about/governing-council", label: "Governing Council" },
                { to: "/about/academic-advisory-committee", label: "Academic Advisory" },
                { to: "/about/vision-mission", label: "Vision & Mission" },
                { to: "/about/policies", label: "Institutional Policies" },
              ].map(({ to, label }) => (
                <li key={label}>
                  <Link
                    to={to}
                    className="group flex items-center justify-between hover:text-rose-400 dark:hover:text-rose-300 transition-colors py-0.5"
                  >
                    <span>{label}</span>
                    <ArrowUpRight
                      size={14}
                      className="opacity-0 -translate-x-1.5 transition-all group-hover:opacity-100 group-hover:translate-x-0 text-rose-400"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Section 2: Quick Links ── */}
          <div className="col-span-6 sm:col-span-3 lg:col-span-2">
            <h3 className="text-sm font-black uppercase tracking-[0.2em] text-rose-400 dark:text-rose-400 font-oswald mb-4 drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]">
              Quick Links
            </h3>
            <ul className="space-y-3 text-sm text-stone-300 font-sans font-medium drop-shadow-[0_1px_3px_rgba(0,0,0,0.95)]">
              {[
                { to: "/about/overview", label: "About the College" },
                { to: "/academics", label: "Programmes Offered" },
                { to: "/placements", label: "Placements & Career" },
                { to: "/campus-life", label: "Campus Facilities" },
                { to: "/student-community/alumni", label: "Alumni Network" },
              ].map(({ to, label }) => (
                <li key={label}>
                  <Link
                    to={to}
                    className="group flex items-center justify-between hover:text-rose-400 dark:hover:text-rose-300 transition-colors py-0.5"
                  >
                    <span>{label}</span>
                    <ArrowUpRight
                      size={14}
                      className="opacity-0 -translate-x-1.5 transition-all group-hover:opacity-100 group-hover:translate-x-0 text-rose-400"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Section 3: Admissions ── */}
          <div className="col-span-6 sm:col-span-3 lg:col-span-2">
            <h3 className="text-sm font-black uppercase tracking-[0.2em] text-rose-400 dark:text-rose-400 font-oswald mb-4 drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]">
              Admissions
            </h3>
            <ul className="space-y-3 text-sm text-stone-300 font-sans font-medium drop-shadow-[0_1px_3px_rgba(0,0,0,0.95)]">
              {[
                { to: "/admissions", label: "Apply Online 2026-27" },
                { to: "/admissions/procedure", label: "Admission Procedure" },
                { to: "/admissions/eligibility", label: "Eligibility Criteria" },
                { to: "/admissions/scholarships", label: "Scholarships" },
                { to: "/contact", label: "Talk to an Advisor" },
              ].map(({ to, label }) => (
                <li key={label}>
                  <Link
                    to={to}
                    search={{} as any}
                    className="group flex items-center justify-between hover:text-rose-400 dark:hover:text-rose-300 transition-colors py-0.5"
                  >
                    <span>{label}</span>
                    <ArrowUpRight
                      size={14}
                      className="opacity-0 -translate-x-1.5 transition-all group-hover:opacity-100 group-hover:translate-x-0 text-rose-400"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Section 4: Institutional Documents ── */}
          <div className="col-span-6 sm:col-span-3 lg:col-span-2">
            <h3 className="text-sm font-black uppercase tracking-[0.2em] text-rose-400 dark:text-rose-400 font-oswald mb-4 drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]">
              Documents &amp; Reports
            </h3>
            <ul className="space-y-3 text-sm text-stone-300 font-sans font-medium drop-shadow-[0_1px_3px_rgba(0,0,0,0.95)]">
              {[
                { to: "/about/policies", label: "Mandatory Disclosure" },
                { to: "/curriculum", label: "Academic Calendar" },
                { to: "/curriculum-and-syllabus", label: "Curriculum & Syllabus" },
                { to: "/naac", label: "NAAC Accreditation" },
                { to: "/nirf", label: "NIRF Disclosures" },
                { to: "/about/anti-ragging-committee", label: "Anti-Ragging Guidelines" },
              ].map(({ to, label }) => (
                <li key={label}>
                  <Link
                    to={to}
                    className="group flex items-center justify-between hover:text-rose-400 dark:hover:text-rose-300 transition-colors py-0.5"
                  >
                    <span>{label}</span>
                    <ArrowUpRight
                      size={14}
                      className="opacity-0 -translate-x-1.5 transition-all group-hover:opacity-100 group-hover:translate-x-0 text-rose-400"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* ── Bottom Bar ── */}
        <div
          className={`relative z-10 mx-auto w-full max-w-[1440px] px-4 sm:px-6 md:px-8 xl:px-12 transition-opacity duration-500 ease-out ${
            effectiveRevealed ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="h-px w-full bg-white/10 dark:bg-white/10" />

          <div className="flex w-full flex-col items-center justify-between gap-6 py-6 sm:flex-row md:py-8">
            {/* Social icons */}
            <div className="flex flex-wrap items-center justify-start gap-3">
              {socials.map(({ label, href, Icon, brandColor }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={label}
                  className="group relative inline-flex h-10 w-10 overflow-hidden items-center justify-center rounded-tl-xl rounded-br-xl rounded-tr-xs rounded-bl-xs border border-white/20 bg-white/5 text-[#CCCCCC] transition-all duration-300 hover:border-white/40 hover:text-white shadow-xs"
                >
                  {/* Liquid Ocean Wave Fill Effect (Brand Color) */}
                  <span className="absolute inset-0 z-0 overflow-hidden pointer-events-none rounded-tl-xl rounded-br-xl rounded-tr-xs rounded-bl-xs">
                    <span
                      style={{ backgroundColor: brandColor }}
                      className="absolute inset-x-0 top-0 h-[140%] translate-y-[150%] group-hover:translate-y-0 transition-transform duration-500 ease-out"
                    >
                      {/* Ocean Wave Crest SVG (Primary) */}
                      <span className="absolute -top-3.5 left-0 w-[200%] h-4 pointer-events-none block">
                        <svg style={{ fill: brandColor }} className="w-full h-full animate-ocean-wave" viewBox="0 0 1200 120" preserveAspectRatio="none">
                          <path d="M0,0 C150,90 350,-40 500,45 C650,130 900,-20 1200,40 L1200,120 L0,120 Z" />
                        </svg>
                      </span>
                      {/* Secondary Depth Layer Wave */}
                      <span className="absolute -top-4 left-0 w-[200%] h-5 opacity-40 pointer-events-none block">
                        <svg style={{ fill: brandColor }} className="w-full h-full animate-ocean-wave-reverse" viewBox="0 0 1200 120" preserveAspectRatio="none">
                          <path d="M0,30 C200,-30 400,90 600,10 C800,-40 1000,70 1200,20 L1200,120 L0,120 Z" />
                        </svg>
                      </span>
                    </span>
                  </span>

                  <Icon
                    size={17}
                    className="relative z-10 transition-colors duration-300 group-hover:text-white"
                  />
                </a>
              ))}
            </div>

            {/* Copyright & Legal */}
            <div className="flex flex-col items-center sm:items-end md:flex-row md:items-center gap-4 sm:gap-6 md:gap-8 text-xs font-semibold uppercase tracking-widest text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.95)]">
              <div className="flex flex-wrap gap-4 md:gap-6 items-center justify-center sm:justify-end">
                <Link to="/about/policies" className="text-white/90 hover:text-white dark:hover:text-rose-300 transition-colors">
                  Privacy Policy
                </Link>
                <Link to="/about/policies" className="text-white/90 hover:text-white dark:hover:text-rose-300 transition-colors">
                  Terms of Service
                </Link>
                <Link to="/credits" className="text-white/90 hover:text-white dark:hover:text-rose-300 transition-colors">
                  Credits
                </Link>
              </div>
              <p className="text-white shrink-0 text-center sm:text-right">&copy; {new Date().getFullYear()} MSAJCE. All rights reserved.</p>
            </div>
          </div>
        </div>
      </footer>

      {/* ── Scroll-to-Top Floating Arrow Button (Hides on scroll, smoothly shows when stopped) ── */}
      <AnimatePresence>
        {showScrollTop && !isScrolling && (
          <motion.div
            initial={{ opacity: 0, scale: 0.75, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.75, y: 12 }}
            transition={{ duration: 0.25, ease: FAST_EASE }}
            className="fixed bottom-20 sm:bottom-24 left-1/2 -translate-x-1/2 z-[99990] flex items-center justify-center pointer-events-auto"
          >
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Scroll to top"
              title="Scroll to top"
              className="group flex items-center justify-center h-9 w-9 sm:h-10 sm:w-10 rounded-full backdrop-blur-xl bg-white/85 dark:bg-[#18181B]/90 text-[#9E2339] dark:text-[#E11D48] border border-white/60 dark:border-white/20 shadow-[0_4px_16px_rgba(0,0,0,0.14)] dark:shadow-[0_4px_20px_rgba(0,0,0,0.6)] hover:bg-white dark:hover:bg-[#202025] hover:border-primary/50 hover:shadow-[0_6px_20px_rgba(158,35,57,0.3)] transition-colors duration-200 focus:outline-none cursor-pointer"
            >
              <ChevronUp className="w-4.5 h-4.5 sm:w-5 sm:h-5 stroke-[2.4] text-primary" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
