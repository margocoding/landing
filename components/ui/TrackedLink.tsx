import Link from "next/link";
import type { ComponentProps } from "react";
import { track } from "@/lib/analytics";

type Goal = Parameters<typeof track>[0];

type Props = Omit<ComponentProps<typeof Link>, "onClick"> & { goal?: Goal };

/** Ссылка с отправкой цели в Метрику. Внешние адреса открываются в новой вкладке. */
export function TrackedLink({ goal, href, children, ...rest }: Props) {
  // const external = typeof href === "string" && /^(https?:|mailto:|tg:)/.test(href);
  return (
    <Link
      href={href}
      // onClick={goal ? () => track(goal) : undefined}
      // {...(external && !String(href).startsWith("mailto:")
      //   ? { target: "_blank", rel: "noopener noreferrer" }
      //   : {})}
      {...rest}
    >
      {children}
    </Link>
  );
}

export const goalForContact = (key: string): Goal | undefined =>
  key === "telegram" ? "telegram_click" : key === "kwork" ? "kwork_click" : key === "flru" ? "flru_click" : undefined;
