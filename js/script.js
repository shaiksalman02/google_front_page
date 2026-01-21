function handleEnter(event) {
    if (event.key === "Enter") {
        event.preventDefault();

        const text = document.querySelector(".search-box").value;
        document.getElementById("output").innerText =
            "You searched for: " + text;
    }
}
