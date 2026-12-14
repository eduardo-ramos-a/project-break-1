function generatePassword() {
  const lengthInput = document.getElementById("length");
  const lengthValue = parseInt(lengthInput.value);

  if (Number.isNaN(lengthValue)) {
    alert("Ingresa un numero entre 12 y 50");
    return;
  } else if (lengthValue < 12) {
    alert("La longitud de la contraseña debe ser mayor que 12");
    return;
  } else if (lengthValue > 50) {
    alert("La longitud de la contraseña debe ser menor que 50");
    return;
  }

  const password = generateRandomPassword(lengthValue);
  const passwordTemplate = `
  <div id="password-result" class="password-result">${password}</div>
`;
  const passwordResult = document.getElementById("password-output");
  passwordResult.innerHTML = passwordTemplate;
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

const copyButton = document.getElementById("copy-password");

copyButton.addEventListener("click", async () => {
  const password = document.getElementById("password-result").textContent;
  if (!password) {
    return;
  }

  try {
    await navigator.clipboard.writeText(password);
    copyButton.textContent = "Copiado!";
  } catch (error) {
    console.log(error);
    alert("No se puedo copiar la contraseña");
  }
});
