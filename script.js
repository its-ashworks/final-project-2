
const loader = document.getElementById("loader");

// Hide loader when the page finishes loading
window.addEventListener("load", function () {

    setTimeout(function () {
        loader.classList.add("hidden");
    }, 400);

});
