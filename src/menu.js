import adoboImg from "./img/adobo.jpg";
import sinigang from "./img/sinigang.jpg";
import lechon from "./img/lechon.jpg"



export function loadMenu() {
    const main = document.createElement("main");
    const headerContainer = document.createElement("div");

    const menuContainer = document.createElement("div");
    menuContainer.className = "menuContainer";

    const h1 = document.createElement("h1");
    h1.textContent = "Menu";

    const menuItems = [
        {
            name: "Adobo",
            img: adoboImg,
        },
        {
            name: "Sinigang",
            img:  sinigang,
        },
        {
            name: "Lechon",
            img: lechon,
        }
    ];

    menuItems.forEach(items => {
        const card = document.createElement("div");
        card.className = "menuCard";

        const img = document.createElement('img');
        img.src = items.img;
        img.alt = items.img;

        const title = document.createElement("h3");
        title.textContent = items.name;

        card.append(img, title);
        menuContainer.appendChild(card);
    })
    headerContainer.append(h1);
    main.append(headerContainer, menuContainer);


    return main
}