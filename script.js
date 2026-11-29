
const loader = document.getElementById("loader");

// Hide loader when the page finishes loading
window.addEventListener("load", function () {

    setTimeout(function () {
        loader.classList.add("hidden");
    }, 400);

});

// RESTAURANT OPENING STATUS

function updateRestaurantStatus() {

    const now = new Date();

    const timeParts = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hourCycle: "h23"
    }).formatToParts(now);

    const hour = Number(
        timeParts.find(part => part.type === "hour").value
    );

    const minute = Number(
        timeParts.find(part => part.type === "minute").value
    );

    const currentTime = hour * 60 + minute;

    const openingTime = 13 * 60;
    const closingTime = 23 * 60;

    const status = document.querySelector(".restaurant-status");
    const statusText = document.getElementById("statusText");
    const statusTime = document.getElementById("statusTime");

    if (!status || !statusText || !statusTime) return;

    if (currentTime >= openingTime && currentTime < closingTime) {

        status.classList.add("is-open");
        status.classList.remove("is-closed");

        statusText.textContent = "OPEN NOW";
        statusTime.textContent = "· Closes at 11:00 PM";

    } else {

        status.classList.add("is-closed");
        status.classList.remove("is-open");

        statusText.textContent = "CLOSED";
        statusTime.textContent = "· Opens at 01:00 PM";

    }
}

updateRestaurantStatus();

setInterval(updateRestaurantStatus, 60000);