declare module "*.svg" {
  import { Component, JSX } from "solid-js";
  const content: Component<JSX.SvgSVGAttributes<SVGSVGElement>>;
  export default content;
}

declare module "*.svg?url" {
  const content: string;
  export default content;
}
