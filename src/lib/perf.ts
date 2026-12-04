/**
 * "Lite mode" for low-end devices: ≤4 GB RAM, ≤4 CPU cores, data-saver / 2G,
 * or a phone-sized screen. The flag is set on <html data-lite="1"> by an inline
 * script in the root layout before first paint, so CSS and JS agree on it.
 *
 * In lite mode: no 3D scene, no film grain, no backdrop blur, no smooth-scroll
 * library — the page keeps its reveal animations but drops the GPU-heavy extras.
 */
export const liteScript = `(function(){try{var n=navigator,c=n.connection||{},m=n.deviceMemory,h=n.hardwareConcurrency;if((m&&m<=4)||(h&&h<=4)||c.saveData||/2g/.test(c.effectiveType||'')||matchMedia('(max-width: 767px)').matches){document.documentElement.dataset.lite='1'}}catch(e){}})();`;

export const isLite = () => typeof document !== "undefined" && document.documentElement.dataset.lite === "1";

/** Phones and tablets: native scrolling is already smooth and cheaper than a JS scroller. */
export const isTouch = () => typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches;
