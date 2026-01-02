
export function loadHomePage() {
    
    const main = document.createElement("main");
    const div = document.createElement("div");
    div.className = "home-page-container";

    const h1 = document.createElement("h1");
    h1.className = "header";
    h1.textContent = "Welcome to Food Heaven Where Flavors Meets Excellence";

    div.appendChild(h1);
    main.appendChild(div);
    return main

}