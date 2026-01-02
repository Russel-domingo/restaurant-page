export function loadAbout() {
    const main = document.createElement("main");

    const aboutContainer = document.createElement("div");
    aboutContainer.className = "aboutContainer";

    const infoText = [
        {
            title: "Name",
            text: "I am an aspiring web developer who is eager to learn and grow in the world of web development. I enjoy creating websites and applications using modern tools and technologies, and I am motivated to improve my skills through hands-on projects and continuous practice.ing "
        },
        {
            title: "Restaurant Name",
            text: "Food Heaven",
        },
    ]

    infoText.forEach(item => {
        const infoContainer = document.createElement("div");
        infoContainer.className = "infoContainer";

        const title = document.createElement("h1");
        title.textContent = item.title;

        const text = document.createElement("p");
        text.textContent = item.text;

        infoContainer.append(title, text);
        aboutContainer.appendChild(infoContainer);
    });
    main.appendChild(aboutContainer);
    return main;
}