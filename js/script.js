function handleEnter(event) {
    const input = event.target;

    const allowedKeys = [
        "Backspace", "Delete", "ArrowLeft", "ArrowRight",
        "ArrowUp", "ArrowDown", "Tab", " "
    ];

    if (event.key === "Enter") {
        event.preventDefault();
        document.getElementById("output").innerText =
            "You searched for: " + input.value;
        return;
    }

    if (/^[a-zA-Z0-9]$/.test(event.key)) {
        return;
    }
    if (allowedKeys.includes(event.key)) {
        return;
    }
    event.preventDefault();
}
