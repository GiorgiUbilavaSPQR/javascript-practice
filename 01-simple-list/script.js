"use strict";
const displayList = document.getElementById("list");
const input = document.querySelector("input");
const form = document.querySelector("form");
const items = [];
function saveItems() {
  localStorage.setItem("Your Item", JSON.stringify(items));
}

function createListItem(text) {
  const li = document.createElement("li");
  li.textContent = text;
  li.classList.add("list-item");
  displayList.appendChild(li);
  const dltBtn = document.createElement("button");
  dltBtn.textContent = "×";
  dltBtn.setAttribute("aria-label", `Delete ${text}`);
  li.appendChild(dltBtn);
  dltBtn.addEventListener("click", function () {
    if (window.confirm(`Do you want to remove ${text}?`)) {
      const index = items.indexOf(text);
      if (index !== -1) {
        items.splice(index, 1);
        saveItems();
      }
      li.remove();
    }
  });
}

const storageItem = localStorage.getItem("Your Item");

if (storageItem) {
  const savedItems = JSON.parse(storageItem);
  for (const item of savedItems) {
    createListItem(item);
    items.push(item);
  }
}

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const value = input.value.trim();

  if (!value) {
    alert("Please enter a value");
    return;
  }

  const duplicateExists = items.some(
    (item) => value.toLowerCase() === item.toLowerCase(),
  );
  if (duplicateExists) {
    alert(`You already have ${value}`);
    return;
  }

  createListItem(value);
  items.push(value);
  saveItems();
  input.value = "";
});
