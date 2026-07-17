const scrollers = document.getElementsByClassName("scroller");

const prefersReducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
if (!prefersReducedMotionQuery.matches) {
    Array.from(scrollers).forEach(scroller =>
        addScrollAnimation(scroller));
}

function addScrollAnimation(scroller) {
    scroller.setAttribute("data-animated", true);
    let scrollerInner = scroller.querySelector(".scroller__inner");
    Array.from(scrollerInner.children).forEach(child => {
        let duplicatedChild = child.cloneNode(true);
        duplicatedChild.setAttribute("aria-hidden", true);
        scrollerInner.appendChild(duplicatedChild);
    });
}
