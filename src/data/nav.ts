import { services } from "@data/services/services";
export interface NavItem {
  href: string;
  label: string;
  ariaLabel: string;
}
export interface NavGroup {
  label: string;
  links: NavItem[];
}
export interface NavLink extends NavItem {
  children?: NavGroup[];
}
export const navLinks: NavLink[] = [
  { href: "/", label: "Home", ariaLabel: "Triangulated Studio home" },
  {
    href: "/services",
    label: "Services",
    ariaLabel: "Explore services",
    children: [
      {
        label: "Services",
        links: services.map((service) => ({
          href: `/services/${service.slug}`,
          label: service.title,
          ariaLabel: service.title,
        })),
      },
    ],
  },
  {
    href: "/portfolio",
    label: "Portfolio",
    ariaLabel: "Explore portfolio",
    children: [
      {
        label: "Professional employment work",
        links: [
          ["quality-landscape-and-leisure", "Quality Landscape & Leisure"],
          ["southard-homes", "Southard Homes"],
          ["monarch-media", "Monarch Media"],
        ].map(([slug, label]) => ({
          href: `/portfolio/${slug}`,
          label,
          ariaLabel: `View ${label}`,
        })),
      },
      {
        label: "Independent websites",
        links: [
          {
            href: "/portfolio/anthony-felker",
            label: "AnthonyFelker.com",
            ariaLabel: "View AnthonyFelker.com",
          },
        ],
      },
      {
        label: "Independent engineering",
        links: [
          ["timepunch", "TimePunch"],
          ["portfolio-generator", "Portfolio Generator"],
          ["rpg-engine", "RPG Engine"],
        ].map(([slug, label]) => ({
          href: `/portfolio/${slug}`,
          label,
          ariaLabel: `View ${label}`,
        })),
      },
    ],
  },
  { href: "/about", label: "About", ariaLabel: "About the studio" },
  {
    href: "/contact?type=quote",
    label: "Request a Quote",
    ariaLabel: "Request a free project quote",
  },
];
