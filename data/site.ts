export const SITE = {
  name: "Danil Bashirov",
  role: "Fullstack Software Developer",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://bashirov.tech",
  description:
    "Fullstack-разработчик: веб-приложения на React и Next.js, серверная логика и API на Node.js и NestJS, PostgreSQL, Docker.",
  locale: "ru_RU",
} as const;

/**
 * Единый конфиг контактов. Заполните только реальные значения —
 * пустые (null) ссылки нигде не отображаются.
 */
export type ContactKey = "telegram" | "email" | "kwork" | "flru" | "github";

export interface Contact {
  key: ContactKey;
  label: string;
  /** Отображаемое значение, например @username */
  display: string | null;
  /** Полная ссылка (https://t.me/..., mailto:...) */
  href: string | null;
}

export const KWORK_PROFILE = "https://kwork.ru/user/danil_fullstack";

export const CONTACTS: Contact[] = [
  { key: "telegram", label: "Telegram", display: null, href: null },
  { key: "email", label: "Email", display: null, href: null },
  { key: "kwork", label: "Kwork", display: "danil_fullstack", href: KWORK_PROFILE },
  { key: "flru", label: "FL.ru", display: null, href: null },
  { key: "github", label: "GitHub", display: null, href: null },
];

export const activeContacts = () => CONTACTS.filter((c) => c.href);
