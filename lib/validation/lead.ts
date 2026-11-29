export const PROJECT_TYPES = [
  "Веб-приложение",
  "Frontend",
  "Backend / API",
  "Интеграция сервисов",
  "Доработка существующего проекта",
  "Другое",
] as const;

export interface LeadInput {
  name: string;
  contact: string;
  projectType: string;
  description: string;
  budget: string;
  consent: boolean;
}

export type LeadErrors = Partial<Record<keyof LeadInput, string>>;

const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");

export function validateLead(raw: unknown): { ok: boolean; data: LeadInput; errors: LeadErrors } {
  const r = (raw ?? {}) as Record<string, unknown>;
  const data: LeadInput = {
    name: str(r.name),
    contact: str(r.contact),
    projectType: str(r.projectType),
    description: str(r.description),
    budget: str(r.budget),
    consent: r.consent === true,
  };
  const errors: LeadErrors = {};

  if (data.name.length < 2) errors.name = "Укажите имя (минимум 2 символа).";
  else if (data.name.length > 80) errors.name = "Имя слишком длинное.";

  if (data.contact.length < 3) errors.contact = "Укажите Telegram, email или телефон.";
  else if (data.contact.length > 120) errors.contact = "Слишком длинное значение.";

  if (!(PROJECT_TYPES as readonly string[]).includes(data.projectType))
    errors.projectType = "Выберите тип проекта.";

  if (data.description.length < 10) errors.description = "Опишите задачу хотя бы в нескольких словах.";
  else if (data.description.length > 3000) errors.description = "Максимум 3000 символов.";

  if (data.budget.length > 80) errors.budget = "Слишком длинное значение.";

  if (!data.consent) errors.consent = "Необходимо согласие на обработку персональных данных.";

  return { ok: Object.keys(errors).length === 0, data, errors };
}
