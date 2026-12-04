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
  { key: "telegram", label: "Telegram", display: '@flofeyka', href: 'https://t.me/flofeyka' },
  { key: "email", label: "Email", display: 'danilbashirov0@gmail.com', href: 'mailto:danilbashirov0@gmail.com' },
  { key: "kwork", label: "Kwork", display: "danil_fullstack", href: KWORK_PROFILE },
  { key: "flru", label: "FL.ru", display: 'Danil Bashirov', href: 'https://www.fl.ru/users/flofey/' },
  { key: "github", label: "GitHub", display: '@margocoding', href: 'https://github.com/margocoding' },
];

export const activeContacts = () => CONTACTS.filter((c) => c.href);
