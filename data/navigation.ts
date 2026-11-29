export interface NavItem {
  label: string;
  href: string;
}

export const NAV: NavItem[] = [
  { label: "About", href: "/#about" },
  { label: "Services", href: "/#services" },
  { label: "Projects", href: "/projects" },
  { label: "Reviews", href: "/reviews" },
  { label: "Контакты", href: "/contacts" },
];

export const FOOTER_LEGAL: NavItem[] = [
  { label: "Политика конфиденциальности", href: "/privacy" },
];
