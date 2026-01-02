import "./styles.css";
import restaurantBg from "./img/resbg.png";
import { greeting } from "./greeting.js";
import { loadHomePage } from "./home.js";
import { loadMenu } from "./menu.js";
import { loadAbout } from "./about.js";


const content = document.querySelector("#content");
// content.style.backgroundImage = `url(${restaurantBg})`;

const homeBtn = document.querySelector("#homeBtn");
const menuBtn = document.querySelector("#menuBtn");
const aboutBtn = document.querySelector("#aboutBtn");

content.appendChild(loadHomePage());

function clearContent() {
    content.innerHTML = "";
}

homeBtn.addEventListener('click', () => {
    clearContent();
    content.appendChild(loadHomePage());
});

menuBtn.addEventListener('click', () => {
    clearContent();
    content.appendChild(loadMenu());
});

aboutBtn.addEventListener('click', () => {
    clearContent();
    content.appendChild(loadAbout());
});
console.log(greeting);