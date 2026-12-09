const clockContainer = document.getElementById("clock-display-container");

function time() {
  let date = new Date();
  let rawHour = Math.floor(date.getHours()).toString().padStart(2, "0");
  let rawMinutes = Math.floor(date.getMinutes()).toString().padStart(2, "0");
  let rawSeconds = Math.floor(date.getSeconds()).toString().padStart(2, "0");
  let rawDay = Math.floor(date.getDay()).toString().padStart(2, "0");
  let rawMonth = Math.floor(date.getMonth()).toString().padStart(2, "0");
  let rawYear = Math.floor(date.getFullYear()).toString().padStart(2, "0");

  let time = {
    hour: rawHour,
    minutes: rawMinutes,
    seconds: rawSeconds,
    day: rawDay,
    month: rawMonth,
    year: rawYear,
  };

  let { hour, minutes, seconds, day, month, year } = time;
  return `Today is ${day}/${month}/${year} and the time is: ${hour}:${minutes}:${seconds}`;
}

function paintClock(time) {
  let clockElement = document.createElement("li");
  clockContainer.appendChild(clockElement);
  clockContainer.innerText = time;
}

function setTimeAndDate(time) {
  setInterval(() => paintClock(time()), 1000);
}

setTimeAndDate(time);
