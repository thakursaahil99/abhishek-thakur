/**
 * "Page ready" signal. It flips to true when the preloader finishes or when the
 * page-transition curtain starts lifting, so enter animations play where the
 * visitor can actually see them.
 */
type Fn = () => void;

let ready = false;
const subs = new Set<Fn>();

export function setReady(value: boolean) {
  ready = value;
  if (!value) return;
  const list = [...subs];
  subs.clear();
  list.forEach((fn) => fn());
}

export function onReady(fn: Fn): () => void {
  if (ready) {
    fn();
    return () => {};
  }
  subs.add(fn);
  return () => {
    subs.delete(fn);
  };
}
