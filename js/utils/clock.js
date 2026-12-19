const clockPage = document.querySelector(".clock-container");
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

  if (clockPage) {
    const phrase = phrases(hour, minutes);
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

function phrases(hour, minutes) {
  const totalMinutes = hour * 60 + minutes;

  if (totalMinutes >= 0 * 60 && totalMinutes <= 7 * 60) {
    return `Voy a hacer que no te veo. Apaga y sigue mañana`;
  } else if (totalMinutes >= 7 * 60 && totalMinutes <= 12 * 60) {
    return `Buenos días, desayuna fuerte y a darle al código`;
  } else if (totalMinutes >= 12 * 60 && totalMinutes <= 14 * 60) {
    return `Sigue un poco más, pero no olvides comer algo`;
  } else if (totalMinutes >= 14 * 60 && totalMinutes <= 16 * 60) {
    return `Espero que estes listo para la siesta`;
  } else if (totalMinutes >= 16 * 60 && totalMinutes <= 18 * 60) {
    return `Buenas tardes, ultimo empujon post-siesta!`;
  } else if (totalMinutes >= 18 * 60 && totalMinutes < 22 * 60) {
    return `Esto ya son horas extras,  no vas a heredar la empresa`;
  } else {
    return `Hola noctámbulo, es hora de ir a dormir, mañana el código sigue aquí`;
  }
}

setInterval(clock, 1000);
clock();
