import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

let refreshTimer: number | null = null;

export function scheduleScrollRefresh() {
    if (refreshTimer !== null) {
        window.clearTimeout(refreshTimer);
    }

    refreshTimer = window.setTimeout(() => {
        refreshTimer = null;
        ScrollTrigger.refresh();
    }, 120);
}

export { gsap, ScrollTrigger };
