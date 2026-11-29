type Goal =
  | "cta_click"
  | "telegram_click"
  | "kwork_click"
  | "flru_click"
  | "form_start"
  | "form_success";

declare global {
  interface Window {
    ym?: (id: number, action: string, goal: string) => void;
  }
}

/** Отправка цели в Яндекс Метрику. Без NEXT_PUBLIC_YM_ID ничего не делает. */
export function track(goal: Goal) {
  const id = Number(process.env.NEXT_PUBLIC_YM_ID);
  if (typeof window === "undefined" || !id || !window.ym) return;
  window.ym(id, "reachGoal", goal);
}
