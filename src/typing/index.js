const typewriterContentNodes = document.querySelectorAll(".typewriter-content");
const reduceAnimationsQuery = window.matchMedia("(prefers-reduced-motion: reduced)");

typewriterContentNodes.forEach(node => {
    if (!reduceAnimationsQuery.matches) {
        addTextwriterAnimation(node);
    }
});

async function sleep(ms) {
    await new Promise(response => setTimeout(response, ms));
}

async function addTextwriterAnimation(node) {
    node.setAttribute("data-animated", true);
    let words = JSON.parse(node.getAttribute("data-words"));
    let i_word = 0;
    while (node.isConnected) {
        let content = words[i_word];
        let length = content.length;
        for (let i = 0; i <= length; ++i) {
            node.textContent = content.slice(0, i);
            await sleep(100);
        }
        await sleep(200);
        for (let i = length; i >= 0; --i) {
            node.textContent = content.slice(0, i);
            await sleep(60);
        }
        i_word = (i_word + 1) % words.length;
    }
}
