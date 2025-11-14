
var h1 = document.querySelectorAll(".timer h1");

var startBtn = document.querySelectorAll(".btn button")[0];
var pauseBtn = document.querySelectorAll(".btn button")[1];
var resetBtn = document.querySelectorAll(".btn button")[2];

var sec = 0;
var min = 0;
var hr = 0;

var interval;

function updateTime() {
    sec++;

    if (sec === 60) {
        sec = 0;
        min++;
    }
    if (min === 60) {
        min = 0;
        hr++;
    }   

    h1[0].textContent = (hr < 10 ? "0" + hr : hr) + ":";
    h1[1].textContent = (min < 10 ? "0" + min : min) + ":";
    h1[2].textContent = sec < 10 ? "0" + sec : sec;
}


startBtn.addEventListener("click", function () {
    clearInterval(interval);  
    interval = setInterval(updateTime, 1000);
});


pauseBtn.addEventListener("click", function () {
    clearInterval(interval);
});


resetBtn.addEventListener("click", function () {
    clearInterval(interval);
    sec = 0;
    min = 0;
    hr = 0;

    h1[0].textContent = "00:";
    h1[1].textContent = "00:";
    h1[2].textContent = "00";
});
