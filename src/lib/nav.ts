/** Ask the transition curtain to navigate. */
export function go(href: string) {
  window.dispatchEvent(new CustomEvent<string>("nav:go", { detail: href }));
}
