// Stopwatch variables
let timer;
let seconds = 0;
let minutes = 0;
let hours = 0;
let isRunning = false;

// Elements
const display = document.getElementById("display");
const startBtn = document.getElementById("startBtn");
const stopBtn = document.getElementById("stopBtn");
const resetBtn = document.getElementById("resetBtn");

// Format time to always show 2 digits
function formatTime(unit) {
    return unit < 10 ? "0" + unit : unit;
}

// Update display
function updateDisplay() {
    display.textContent =
        `${formatTime(hours)}:${formatTime(minutes)}:${formatTime(seconds)}`;
}

// Start function
function startTimer() {
    if (!isRunning) {
        isRunning = true;
        timer = setInterval(() => {
            seconds++;
            if (seconds === 60) {
                seconds = 0;
                minutes++;
            }
            if (minutes === 60) {
                minutes = 0;
                hours++;
            }
            updateDisplay();
        }, 1000);
    }
}

// Stop function
function stopTimer() {
    clearInterval(timer);
    isRunning = false;
}

// Reset function
function resetTimer() {
    clearInterval(timer);
    isRunning = false;
    seconds = 0;
    minutes = 0;
    hours = 0;
    updateDisplay();
}

// Event listeners
startBtn.addEventListener("click", startTimer);
stopBtn.addEventListener("click", stopTimer);
resetBtn.addEventListener("click", resetTimer);

// Initialize
updateDisplay();
