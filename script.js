const startTimerButton = document.getElementById('startTimerButton');
const timer = document.getElementById('timerText');

let seconds = 0;
let minutes = 0;

let start = true;

startTimerButton.addEventListener('click', () => {
    if (start) {
        startTimerButton.textContent = "Pause";
    } else {
        startTimerButton.textContent = "Start!";
    }
    start = !start;
});