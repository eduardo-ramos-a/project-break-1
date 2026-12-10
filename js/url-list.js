const addLinkBtn = document.getElementById("add-link-button");
const linkList = document.getElementById("link-list-container");
const linkInput = document.getElementById("link-url-input");
const linkName = document.getElementById("link-input-name");

let savedLinks = JSON.parse(localStorage.getItem("links")) ?? [];

addLinkBtn.addEventListener("click", () => {
  const name = linkName.value;
  let url = linkInput.value;

  if (!url.startsWith("https://") && url) {
    url = "https://" + url;
  }

  if (name && url) {
    savedLinks.push({ name, url });
    localStorage.setItem("links", JSON.stringify(savedLinks));
    displayLinks();
  }
});

function createLinkItem(name, url) {
  const linkItem = document.createElement("li");
  const linkElement = document.createElement("a");
  const deleteButton = document.createElement("button");

  linkElement.href = url;
  linkElement.target = "_blank";
  linkElement.textContent = name;

  deleteButton.textContent = "X";
  deleteButton.addEventListener("click", () => {
    savedLinks = savedLinks.filter(
      (link) => link.name !== name || link.url !== url,
    );
    localStorage.setItem("links", JSON.stringify(savedLinks));
    linkList.removeChild(linkItem);
  });

  linkItem.appendChild(linkElement);
  linkItem.appendChild(deleteButton);

  return linkItem;
}

function displayLinks() {
  linkList.innerHTML = "";

  savedLinks.forEach((link) => {
    const linkItem = createLinkItem(link.name, link.url);
    linkList.appendChild(linkItem);
  });
}

displayLinks();
