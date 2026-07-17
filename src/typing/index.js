const typewriterContentNodes = document.querySelectorAll(".typewriter-content");
const reduceAnimationsQuery = window.matchMedia("(prefers-reduced-motion: reduced)");

typewriterContentNodes.forEach(node => {
    if (!reduceAnimationsQuery.matches) {
        node.setAttribute("data-animated", true);
    }
});
