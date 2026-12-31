import type { FC, SVGProps } from "react";

const InstagramLogo: FC<SVGProps<SVGSVGElement>> = (props) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <defs>
      <radialGradient id="ig-grad" cx="30%" cy="107%" r="150%">
        <stop offset="0%" stopColor="#fdf497" />
        <stop offset="5%" stopColor="#fdf497" />
        <stop offset="45%" stopColor="#fd5949" />
        <stop offset="60%" stopColor="#d6249f" />
        <stop offset="90%" stopColor="#285AEB" />
      </radialGradient>
    </defs>
    <rect x="2" y="2" width="20" height="20" rx="5.5" fill="url(#ig-grad)" />
    <rect x="5.5" y="5.5" width="13" height="13" rx="3.75" stroke="#ffffff" strokeWidth="1.8" />
    <circle cx="12" cy="12" r="3.1" stroke="#ffffff" strokeWidth="1.8" />
    <circle cx="16.2" cy="7.8" r="1.05" fill="#ffffff" />
  </svg>
);

const FacebookLogo: FC<SVGProps<SVGSVGElement>> = (props) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <circle cx="12" cy="12" r="12" fill="#ffffff" />
    <path
      d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"
      fill="#1877F2"
    />
  </svg>
);

const LinkedInLogo: FC<SVGProps<SVGSVGElement>> = (props) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <rect x="1.5" y="1.5" width="21" height="21" rx="2.5" fill="#ffffff" />
    <path
      d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"
      fill="#0A66C2"
    />
  </svg>
);

const XLogo: FC<SVGProps<SVGSVGElement>> = (props) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <rect width="24" height="24" rx="5" fill="#0F1419" />
    <path
      d="M16.99 5.5h2.36l-5.15 5.89 6.06 8.01h-4.74l-3.72-4.86-4.25 4.86H5.19l5.51-6.3L4.89 5.5h4.86l3.36 4.44L16.99 5.5zm-.83 12.49h1.31L9.03 6.84H7.63l8.53 11.15z"
      fill="#ffffff"
    />
  </svg>
);

const YouTubeLogo: FC<SVGProps<SVGSVGElement>> = (props) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <path
      d="M22.54 6.42a2.78 2.78 0 00-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 00-1.94 2A29 29 0 001 12a29 29 0 00.46 5.58 2.78 2.78 0 001.94 2c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 001.94-2A29 29 0 0023 12a29 29 0 00-.46-5.58z"
      fill="#FF0000"
    />
    <path d="M9.75 15.02l5.75-3.02-5.75-3.02v6.04z" fill="#ffffff" />
  </svg>
);

const socialLinks = [
  {
    label: "Instagram",
    href: "https://instagram.com",
    Icon: InstagramLogo,
    brandColor: "#E1306C",
    hoverBorder: "hover:border-[#E1306C]",
    iconClass: "w-6 h-6",
  },
  {
    label: "Facebook",
    href: "https://facebook.com",
    Icon: FacebookLogo,
    brandColor: "#1877F2",
    hoverBorder: "hover:border-[#1877F2]",
    iconClass: "w-6 h-6",
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com",
    Icon: LinkedInLogo,
    brandColor: "#0A66C2",
    hoverBorder: "hover:border-[#0A66C2]",
    iconClass: "",
  },
  {
    label: "X (Twitter)",
    href: "https://x.com",
    Icon: XLogo,
    brandColor: "#0F1419",
    hoverBorder: "hover:border-[#0F1419] dark:hover:border-white/40",
    iconClass: "",
  },
  {
    label: "YouTube",
    href: "https://youtube.com",
    Icon: YouTubeLogo,
    brandColor: "#FF0000",
    hoverBorder: "hover:border-[#FF0000]",
    iconClass: "",
  },
];

export function StickySocialBar() {
  return (
    <aside
      aria-label="Social Media Quick Links"
      className="fixed left-0 top-1/2 -translate-y-1/2 z-40 hidden md:flex flex-col items-start gap-1.5 select-none pointer-events-auto"
    >
      {socialLinks.map(({ label, href, Icon, brandColor, hoverBorder, iconClass }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noreferrer noopener"
          aria-label={`Visit MSAJCE on ${label}`}
          className={`group relative flex items-center h-11 min-w-11 w-auto pl-2.5 pr-2.5 rounded-r-lg border border-l-0 border-border/80 dark:border-white/15 bg-background/95 dark:bg-[#18181B]/95 backdrop-blur-md shadow-md transition-all duration-300 hover:pr-4 hover:shadow-lg ${hoverBorder} overflow-hidden`}
        >
          {/* Liquid Ocean Wave Fill Effect on Hover (Brand Color) */}
          <span className="absolute inset-0 z-0 overflow-hidden pointer-events-none rounded-r-lg">
            <span
              style={{ backgroundColor: brandColor }}
              className="absolute inset-x-0 top-0 h-[140%] translate-y-[150%] group-hover:translate-y-0 transition-transform duration-500 ease-out"
            >
              <span className="absolute -top-3.5 left-0 w-[200%] h-4 pointer-events-none block">
                <svg
                  style={{ fill: brandColor }}
                  className="w-full h-full animate-ocean-wave"
                  viewBox="0 0 1200 120"
                  preserveAspectRatio="none"
                >
                  <path d="M0,0 C150,90 350,-40 500,45 C650,130 900,-20 1200,40 L1200,120 L0,120 Z" />
                </svg>
              </span>
              <span className="absolute -top-4 left-0 w-[200%] h-5 opacity-40 pointer-events-none block">
                <svg
                  style={{ fill: brandColor }}
                  className="w-full h-full animate-ocean-wave-reverse"
                  viewBox="0 0 1200 120"
                  preserveAspectRatio="none"
                >
                  <path d="M0,30 C200,-30 400,90 600,10 C800,-40 1000,70 1200,20 L1200,120 L0,120 Z" />
                </svg>
              </span>
            </span>
          </span>

          {/* Official Social Brand Logo */}
          <Icon className={`relative z-10 shrink-0 ${iconClass || "w-[22px] h-[22px]"}`} />

          {/* Slide-out Label on Hover */}
          <span className="relative z-10 max-w-0 opacity-0 group-hover:max-w-[140px] group-hover:opacity-100 group-hover:ml-2.5 font-oswald text-xs font-bold uppercase tracking-wider text-white whitespace-nowrap overflow-hidden transition-all duration-300 ease-out">
            {label}
          </span>
        </a>
      ))}
    </aside>
  );
}
