const clock = () => {
  const date = new Date();
  const hour = Math.floor(date.getHours()).toString().padStart(2, "0");
  const minutes = Math.floor(date.getMinutes()).toString().padStart(2, "0");
  const seconds = Math.floor(date.getSeconds()).toString().padStart(2, "0");

  const outputTime = `${hour}:${minutes}:${seconds}`;

  const clockContainer = document.getElementById("clock-display-container");
  const dateContainer = document.getElementById("date-display-container");
  const formattedDate = outputDate(date);
  const phraseContainer = document.getElementById("phrase-display-container");

  clockContainer.innerText = outputTime;
  dateContainer.innerText = formattedDate;

  const phrase = phrases(hour);
  phraseContainer.innerText = phrase;
};

const outputDate = (date) => {
  const day = Math.floor(date.getDay()).toString().padStart(2, "0");
  const month = Math.floor(date.getMonth()).toString().padStart(2, "0");
  const year = Math.floor(date.getFullYear()).toString().padStart(2, "0");

  return `${day}/${month}/${year}`;
};

function phrases(hour) {
  if (hour >= 0 && hour <= 7) {
    return `Es hora de descansar. Apaga y sigue mañana`;
  } else if (hour >= 7 && hour < 12) {
    return `Buenos días, desayuna fuerte y a darle al código`;
  } else if (hour >= 12 && hour < 14) {
    return `Sigue un poco más, pero no olvides comer algo`;
  } else if (hour >= 14 && hour < 16) {
    return `Espero que hayas comido`;
  } else if (hour >= 16 && hour < 18) {
    return `Buenas tardes, ultimo empujon!`;
  } else if (hour >= 18 && hour < 22) {
    return `Esto ya son horas extras, ... piensa en parar pronto`;
  } else if (hour >= 22 && hour < 0) {
    return `Buenas noches, es hora de pensar en parar y descansar`;
  }
}

setInterval(clock, 1000);
