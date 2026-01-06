import type { JSX } from "solid-js/jsx-runtime";

export function AppMain(props: { children: JSX.Element }) {
  return (
    <main
      class="
        pt-(--header-height)
        min-h-dvh
        bg-muted/40
      "
    >
      <div>{props.children}</div>
    </main>
  );
}
