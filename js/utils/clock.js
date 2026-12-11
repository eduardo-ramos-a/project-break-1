const indexPage = document.getElementById("index-page");
const clock = () => {
  const date = new Date();
  const hour = date.getHours();
  const minutes = date.getMinutes();
  const seconds = date.getSeconds();

  const timeB = [hour, minutes, seconds];
  const formattedTime = timeB.map((time) => time.toString().padStart(2, "0"));
  const [hourF, minutesF, secondsF] = formattedTime;

  const outputTime = `${hourF}:${minutesF}:${secondsF}`;

  const clockContainer = document.getElementById("clock-display-container");
  const dateContainer = document.getElementById("date-display-container");
  const formattedDate = outputDate(date);
  const phraseContainer = document.getElementById("phrase-display-container");

  clockContainer.innerText = outputTime;
  dateContainer.innerText = formattedDate;

  if (!indexPage) {
    const phrase = phrases(hour);
    phraseContainer.innerText = phrase;
  }
};

const outputDate = (date) => {
  const day = date.getDate();
  const month = date.getMonth() + 1;
  const year = date.getFullYear();

  const dateB = [day, month, year];
  const formattedDate = dateB.map((date) => date.toString().padStart(2, "0"));
  const [dayF, monthF, yearF] = formattedDate;

  return `${dayF}/${monthF}/${yearF}`;
};

function phrases(hour) {
  if (hour >= 0 && hour <= 7) {
    return `Voy a hacer que no te veo. Apaga y sigue mañana`;
  } else if (hour > 7 && hour <= 12) {
    return `Buenos días, desayuna fuerte y a darle al código`;
  } else if (hour > 12 && hour <= 14) {
    return `Sigue un poco más, pero no olvides comer algo`;
  } else if (hour > 14 && hour <= 16) {
    return `Espero que estes listo para la siesta`;
  } else if (hour > 16 && hour <= 18) {
    return `Buenas tardes, ultimo empujon post-siesta!`;
  } else if (hour > 18 && hour <= 22) {
    return `Esto ya son horas extras, ... no vas a heredar la empresa`;
  } else {
    return `Hola noctámbulo, es hora de ir a dormir, mañana el código sigue aquí`;
  }
}

setInterval(clock, 1000);
clock();
