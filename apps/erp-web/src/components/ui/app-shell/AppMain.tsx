import type { JSX } from "solid-js/jsx-runtime";

export function AppMain(props: { children: JSX.Element }) {
  return (
    <main
      class="
        pt-(--header-height)
        min-h-dvh
        grid grid-rows-[auto_auto_1fr]
      "
    >
      {props.children}
    </main>
  );
}
