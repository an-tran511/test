import type { JSX } from "solid-js";

export function AppShell(props: { children: JSX.Element }) {
  return (
    <div class="min-h-dvh bg-background text-foreground">{props.children}</div>
  );
}
