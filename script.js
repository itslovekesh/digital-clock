const clock = document.getElementById("Clock");
function updateClock() {
    const Datee = new Date();
    const timeString = Datee.toLocaleTimeString();
    clock.textContent = timeString;

    document.title = timeString + " | Digital Clock";
}
setInterval(updateClock, 1000);