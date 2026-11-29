"use client";

import Link from "next/link";
import { useRef, useState, type FormEvent } from "react";
import { PROJECT_TYPES, validateLead, type LeadErrors } from "@/lib/validation/lead";
import { track } from "@/lib/analytics";

type Status = "idle" | "loading" | "success" | "error";

export function LeadForm() {
  const [errors, setErrors] = useState<LeadErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const started = useRef(false);
  const mountedAt = useRef(Date.now());

  const onStart = () => {
    if (!started.current) {
      started.current = true;
      track("form_start");
    }
  };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const payload = {
      name: fd.get("name"),
      contact: fd.get("contact"),
      projectType: fd.get("projectType"),
      description: fd.get("description"),
      budget: fd.get("budget"),
      consent: fd.get("consent") === "on",
    };

    const check = validateLead(payload);
    setErrors(check.errors);
    if (!check.ok) {
      setStatus("idle");
      setMessage("");
      return;
    }

    setStatus("loading");
    setMessage("");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...check.data,
          website: fd.get("website"), // honeypot
          elapsed: Date.now() - mountedAt.current,
        }),
      });
      const json = (await res.json().catch(() => ({}))) as { error?: string; errors?: LeadErrors };

      if (res.ok) {
        setStatus("success");
        setMessage("Заявка отправлена. Я свяжусь с вами по указанному контакту.");
        track("form_success");
        e.currentTarget.reset();
        return;
      }
      if (json.errors) setErrors(json.errors);
      setStatus("error");
      setMessage(
        res.status === 503
          ? "Приём заявок через форму сейчас не настроен. Заявка НЕ отправлена — напишите напрямую через контакты на странице."
          : res.status === 429
            ? "Слишком много попыток. Попробуйте позже."
            : "Не удалось отправить заявку. Проверьте поля и попробуйте ещё раз.",
      );
    } catch {
      setStatus("error");
      setMessage("Нет соединения с сервером. Заявка не отправлена.");
    }
  }

  const err = (k: keyof LeadErrors) => (errors[k] ? `${k}-err` : undefined);

  return (
    <form className="form" onSubmit={onSubmit} onInput={onStart} noValidate>
      <div className="field">
        <label htmlFor="name">Имя</label>
        <input id="name" name="name" className="input" autoComplete="name" aria-invalid={!!errors.name} aria-describedby={err("name")} />
        {errors.name && <p id="name-err" className="error">{errors.name}</p>}
      </div>

      <div className="field">
        <label htmlFor="contact">Контакт для связи</label>
        <input id="contact" name="contact" className="input" placeholder="Telegram, email или телефон" autoComplete="off" aria-invalid={!!errors.contact} aria-describedby={err("contact")} />
        {errors.contact && <p id="contact-err" className="error">{errors.contact}</p>}
      </div>

      <div className="field">
        <label htmlFor="projectType">Тип проекта</label>
        <select id="projectType" name="projectType" className="input" defaultValue="" aria-invalid={!!errors.projectType} aria-describedby={err("projectType")}>
          <option value="" disabled>Выберите…</option>
          {PROJECT_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
        </select>
        {errors.projectType && <p id="projectType-err" className="error">{errors.projectType}</p>}
      </div>

      <div className="field">
        <label htmlFor="description">Описание задачи</label>
        <textarea id="description" name="description" className="input" aria-invalid={!!errors.description} aria-describedby={err("description")} />
        {errors.description && <p id="description-err" className="error">{errors.description}</p>}
      </div>

      <div className="field">
        <label htmlFor="budget">Предполагаемый бюджет <span className="opt">(необязательно)</span></label>
        <input id="budget" name="budget" className="input" inputMode="text" aria-invalid={!!errors.budget} aria-describedby={err("budget")} />
        {errors.budget && <p id="budget-err" className="error">{errors.budget}</p>}
      </div>

      {/* Honeypot: скрыто от людей */}
      <div className="hp" aria-hidden="true">
        <label>Не заполняйте<input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>

      <div className="field">
        <label className="check">
          <input type="checkbox" name="consent" aria-invalid={!!errors.consent} aria-describedby={err("consent")} />
          <span>
            Согласен на обработку персональных данных в соответствии с{" "}
            <Link href="/privacy">политикой конфиденциальности</Link>.
          </span>
        </label>
        {errors.consent && <p id="consent-err" className="error">{errors.consent}</p>}
      </div>

      <button type="submit" className="btn btn--primary" disabled={status === "loading"}>
        {status === "loading" ? "Отправляю…" : "Отправить заявку"}
      </button>

      <div aria-live="polite">
        {message && <p className={`notice ${status === "success" ? "notice--ok" : "notice--err"}`}>{message}</p>}
      </div>
    </form>
  );
}
