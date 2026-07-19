const glowingNodes = document.querySelectorAll(".glow-effect");

glowingNodes.forEach(node => {
    node.addEventListener("mousemove", (event) => handleGlowPosition(event, node));
});

function handleGlowPosition(event, node) {
    let xOffset = event.pageX - node.offsetLeft;
    let yOffset = event.pageY - node.offsetTop;
    node.style.setProperty("--glow-x-offset", `${xOffset}px`);
    node.style.setProperty("--glow-y-offset", `${yOffset}px`);
}
