import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Hide as soon as the bundle runs, not after Webflow ready + init delay, so it doesn't flash on load
const floatingButton = document.querySelector(".section_floating-booking-button");
if (floatingButton) gsap.set(floatingButton, { opacity: 0, visibility: "hidden" });

export const bookingButtonOnScroll = () => {
    const bookingButton = document.querySelector(".section_floating-booking-button");
    const footerElement = document.querySelector(".section_cta");
    
    if (!bookingButton || !footerElement) return;

    let mm = gsap.matchMedia();

    mm.add(
        {
          isMobile: 'screen and (max-width: 767px)',
          isDesktop: 'screen and (min-width: 768px)',
        },
        (context) => {
          const { conditions } = context;

          // Create the scroll-triggered animation
          gsap.to(bookingButton, {
            opacity: 1,
            visibility: "visible",
            scrollTrigger: {
                // Absolute scroll position: .page-wrapper is ScrollSmoother's fixed wrapper, so measuring
                // from it made the start depend on the scroll position at page load
                start: 800,
                endTrigger: ".section_cta",
                end: "top bottom",
                toggleActions: "play reverse play reverse",
            }
          });
        })    
}