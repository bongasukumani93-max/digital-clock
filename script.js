function updateClock() {

    // Get the current date and time
    const now = new Date();

    // Get hours, minutes and seconds
    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();

    // Determine AM or PM
    let period = hours >= 12 ? "PM" : "AM";

    // Convert 24-hour time to 12-hour time
    hours = hours % 12;

    // Change 0 to 12 for 12 AM
    hours = hours === 0 ? 12 : hours;

    // Add a zero in front of numbers below 10
    hours = hours < 10 ? "0" + hours : hours;
    minutes = minutes < 10 ? "0" + minutes : minutes;
    seconds = seconds < 10 ? "0" + seconds : seconds;

    // Display the time on the webpage
    document.getElementById("clock").innerText =
        `${hours}:${minutes}:${seconds} ${period}`;
        // Display the current date
const dateOptions = {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
};

document.getElementById("date").innerText =
    now.toLocaleDateString("en-US", dateOptions);
}

// Run the clock immediately
updateClock();

// Update the clock every second
setInterval(updateClock, 1000);// Dark mode / light mode toggle
const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function () {

    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {
        themeBtn.innerText = "🌙 Dark Mode";
    } else {
        themeBtn.innerText = "☀️ Light Mode";
    }
});