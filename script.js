console.log("اسکریپت لود شد!");

// درست کردن همه selectorها
const theTimer = document.querySelector(".timer");
const textArea = document.querySelector("#textArea");  // حالا اسم درستش textArea هست
const originText = document.getElementById("origin-text").innerText; // یا innerHTML
const resetButton = document.querySelector(".reset");

let timer = [0, 0, 0, 0]; // [دقیقه، ثانیه، صدم، شمارنده]
let timerRunning = false;
let intervalId = null;

function checkNumber(num) {
    return num < 10 ? "0" + num : num;
}

function runTimer() {
    timer[3]++;
    timer[0] = Math.floor(timer[3] / 6000);
    timer[1] = Math.floor((timer[3] / 100) % 60);
    timer[2] = Math.floor(timer[3] % 100);

    theTimer.textContent = `${checkNumber(timer[0])}:${checkNumber(timer[1])}:${checkNumber(timer[2])}`;
}

function start() {
    console.log("شروع شد! تایمر فعال شد");
    if (textArea.value.length === 0 && !timerRunning) {
        timerRunning = true;
        intervalId = setInterval(runTimer, 10);
    }
}

function spellCheck() {
    const textEntered = textArea.value;
    const partialText = originText.substring(0, textEntered.length);

    if (textEntered === originText) {
        textArea.style.borderColor = "#10b981";
        clearInterval(intervalId);
        theTimer.style.color = "#10b981";
    } else if (textEntered === partialText) {
        textArea.style.borderColor = "#f59e0b";
    } else {
        textArea.style.borderColor = "#ef4444";
    }
}

function reset() {
    clearInterval(intervalId);
    intervalId = null;
    timer = [0, 0, 0, 0];
    timerRunning = false;
    theTimer.textContent = "00:00:00";
    theTimer.style.color = "inherit";
    textArea.value = "";
    textArea.style.borderColor = "";
}

// حالا که DOM لود شده، ایونت‌ها رو وصل کن
textArea.addEventListener("keypress", start);
textArea.addEventListener("keyup", spellCheck);
resetButton.addEventListener("click", reset);
