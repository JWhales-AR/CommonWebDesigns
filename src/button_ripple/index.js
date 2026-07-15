let rippleButtons = document.getElementsByClassName("ripples-on-click");

function cleanExpiredRipples() {
    let expiredRipples = document.getElementsByClassName("ripple-circle");
    Array.from(expiredRipples).forEach(ripple => ripple.remove());
}

function showRippleEffect(event) {
    cleanExpiredRipples();

    let button = event.currentTarget;
    let buttonWidth = button.clientWidth;
    let buttonHeight = button.clientHeight;
    let diameter = Math.max(buttonWidth, buttonHeight);
    let radius = Math.round(diameter / 2);
    let topOffset = event.clientY - button.offsetTop - radius;
    let leftOffset = event.clientX - button.offsetLeft - radius;

    let rippleElement = document.createElement("div");
    rippleElement.classList.add("ripple-circle");
    rippleElement.style.width = `${diameter}px`;
    rippleElement.style.top = `${topOffset}px`;
    rippleElement.style.left = `${leftOffset}px`;
    button.appendChild(rippleElement);
}

Array.from(rippleButtons).forEach(button => {
    button.addEventListener("click", showRippleEffect);
})
