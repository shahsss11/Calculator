const title = document.getElementById("title");
const changeTextBtn = document.getElementById("changeTextBtn");

changeTextBtn.addEventListener("click", () => {
    title.textContent = "Текст изменен!";
});

const themeButton = document.getElementById("themeButton");

themeButton.addEventListener("click", () => {
    document.body.classList.toggle("dark");
});


const showButton = document.getElementById("showButton");
const info = document.getElementById("info");

showButton.addEventListener("click", () => {
    info.classList.toggle("hidden");
});


const input = document.getElementById("userInput");
const preview = document.getElementById("preview");
const counter = document.getElementById("counter");

input.addEventListener("input", () => {
    const textLength = input.value.length;
    
    preview.textContent = input.value;
    counter.textContent = textLength;

    if (textLength >= 20) {
        counter.classList.add("limit-exceeded");
    } else {
        counter.classList.remove("limit-exceeded");
    }
});


const addBtn = document.getElementById("addBtn");
const container = document.getElementById("container");

addBtn.addEventListener("click", () => {
    const p = document.createElement("p");
    p.textContent = "Новый элемент" + " " + (container.children.length + 1);
    container.append(p);
});


const removeBtn = document.getElementById("removeBtn");

removeBtn.addEventListener("click", () => {
    if (container.lastElementChild) {
        container.lastElementChild.remove();
    }
});


title.addEventListener("mouseover", () => {
    title.style.color = "#8a8a8a";
});

title.addEventListener("mouseout", () => {
    title.style.color = "";
});