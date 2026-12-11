const body = document.body;

const photos = [
  "./assets/img/apple.jpg",
  "./assets/img/apple2.jpg",
  "./assets/img/color-background.jpg",
  "./assets/img/commodore1.jpg",
  "./assets/img/commodore2.jpg",
  "./assets/img/mac.jpg",
  "./assets/img/nikon.jpg",
  "./assets/img/personal-computer.jpg",
  "./assets/img/rack.jpg",
  "./assets/img/reloj.jpg",
];

const changeBackground = () => {
  const randomNumber = Math.floor(Math.random() * photos.length);
  let newBackgroundImage = photos[randomNumber];
  body.style.backgroundImage = `url(${newBackgroundImage})`;
};

setInterval(changeBackground, 15000);

changeBackground();
