function generatePassword() {
  const lengthInput = document.getElementById("length");
  const lenghtValue = parseInt(lengthInput.value);

  if (Number.isNaN(lenghtValue)) {
    alert("Ingresa un numero entre 12 y 50");
    return;
  } else if (lenghtValue < 12) {
    alert("La longitud de la contraseña debe ser mayor que 12");
    return;
  } else if (lenghtValue > 50) {
    alert("La longitud de la contraseña debe ser menor que 50");
    return;
  }

  const password = generateRandomPassword(lenghtValue);
  const passwordResult = document.getElementById("password-result");
  passwordResult.innerText = password;
}

function generateRandomPassword(lenghtValue) {
  const upperCase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const lowerCase = "abcdefghijklmnopqrstuvwxyz";
  const numbers = "0123456789";
  const symbols = "!@#$%^&*()-_=+";

  const allChars = upperCase + lowerCase + symbols + numbers;
  let password = "";

  password += upperCase.charAt(Math.floor(Math.random() * upperCase.length));
  password += lowerCase.charAt(Math.floor(Math.random() * lowerCase.length));
  password += symbols.charAt(Math.floor(Math.random() * symbols.length));
  password += numbers.charAt(Math.floor(Math.random() * numbers.length));

  for (let i = password.length; i < lenghtValue; i++) {
    password += allChars.charAt(Math.floor(Math.random() * allChars.length));
  }
  password = password
    .split("")
    .sort(() => 0.5 - Math.random())
    .join("");

  return password;
}

document.getElementById("generate-password").addEventListener("click", (e) => {
  e.preventDefault();
  generatePassword();
});
