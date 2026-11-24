
const temples = [
    {
        templeName: "Aba Nigeria",
        location: "Aba, Nigeria",
        dedicated: "2005, August, 7",
        area: 11500,
        imageUrl: "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/aba-nigeria/400x250/aba-nigeria-temple-lds-273999-wallpaper.jpg"
    },
    {
        templeName: "Manti Utah",
        location: "Manti, Utah, United States",
        dedicated: "1888, May, 21",
        area: 74792,
        imageUrl: "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/manti-utah/400x250/manti-temple-768192-wallpaper.jpg"
    },
    {
        templeName: "Payson Utah",
        location: "Payson, Utah, United States",
        dedicated: "2015, June, 7",
        area: 96630,
        imageUrl: "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/payson-utah/400x225/payson-utah-temple-exterior-1416671-wallpaper.jpg"
    },
    {
        templeName: "Yigo Guam",
        location: "Yigo, Guam",
        dedicated: "2020, May, 2",
        area: 6861,
        imageUrl: "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/yigo-guam/400x250/yigo_guam_temple_2.jpg"
    },
    {
        templeName: "Washington D.C.",
        location: "Kensington, Maryland, United States",
        dedicated: "1974, November, 19",
        area: 156558,
        imageUrl: "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/washington-dc/400x250/washington_dc_temple-exterior-2.jpeg"
    },
    {
        templeName: "Lima Perú",
        location: "Lima, Perú",
        dedicated: "1986, January, 10",
        area: 9600,
        imageUrl: "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/lima-peru/400x250/lima-peru-temple-evening-1075606-wallpaper.jpg"
    },
    {
        templeName: "Mexico City Mexico",
        location: "Mexico City, Mexico",
        dedicated: "1983, December, 2",
        area: 116642,
        imageUrl: "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/mexico-city-mexico/400x250/mexico-city-temple-exterior-1518361-wallpaper.jpg"
    },


    {
        templeName: "Accra Ghana",
        location: "Accra, Ghana",
        dedicated: "2004, January, 11",
        area: 17500,
        imageUrl: "https://www.churchofjesuschrist.org/imgs/5de4eea2484dc25b0d4239e59d34905ff8b5c4fe/full/,500/0/default"
    },

    {
        templeName: "Salt Lake Utah",
        location: "Salt Lake City, Utah, United States",
        dedicated: "1893, April, 6",
        area: 253015,
        imageUrl: "https://www.churchofjesuschrist.org/imgs/a450d6cb7c375ec278fca7dff16a5cf5c2ab3317/full/,500/0/default"
    },


    {
        templeName: "Rome Italy",
        location: "Rome, Italy",
        dedicated: "2019, March, 10",
        area: 41010,
        imageUrl: "https://www.churchofjesuschrist.org/imgs/60ecad34b8ccba920297633d3f3b4763a7785667/full/800,/0/default"
    }
];

const templeContainer = document.querySelector("#temple-container");
const navigation = document.querySelector(".primary-nav");
const menuButton = document.querySelector(".menu-toggle");


function displayTemples(templeList) {

    templeContainer.innerHTML = "";

    templeList.forEach((temple) => {

        const card = document.createElement("figure");
        card.classList.add("temple-card");

        const image = document.createElement("img");
        image.src = temple.imageUrl;
        image.alt = `${temple.templeName} temple`;
        image.loading = "lazy";

        const caption = document.createElement("figcaption");

        const name = document.createElement("h2");
        name.textContent = temple.templeName;

        const location = document.createElement("p");
        location.innerHTML = `<strong>Location:</strong> ${temple.location}`;

        const dedicated = document.createElement("p");
        dedicated.innerHTML = `<strong>Dedicated:</strong> ${temple.dedicated}`;

        const area = document.createElement("p");
        area.innerHTML = `<strong>Area:</strong> ${temple.area.toLocaleString()} sq ft`;

        caption.appendChild(name);
        caption.appendChild(location);
        caption.appendChild(dedicated);
        caption.appendChild(area);

        card.appendChild(image);
        card.appendChild(caption);

        templeContainer.appendChild(card);
    });
}



function filterTemples(filter) {

    let filteredTemples = temples;

    if (filter === "old") {
        filteredTemples = temples.filter((temple) =>
            Number(temple.dedicated.split(",")[0]) < 1900
        );
    }

    else if (filter === "new") {
        filteredTemples = temples.filter((temple) =>
            Number(temple.dedicated.split(",")[0]) > 2000
        );
    }

    else if (filter === "large") {
        filteredTemples = temples.filter((temple) =>
            temple.area > 90000
        );
    }

    else if (filter === "small") {
        filteredTemples = temples.filter((temple) =>
            temple.area < 10000
        );
    }

    displayTemples(filteredTemples);
}



navigation.addEventListener("click", (event) => {

    const link = event.target.closest("a");

    if (!link) return;

    event.preventDefault();

    const filter = link.dataset.filter;

    filterTemples(filter);

    navigation.querySelectorAll("a").forEach((item) => {
        item.classList.remove("active");
    });

    link.classList.add("active");

    navigation.classList.remove("open");

    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation");
    menuButton.querySelector(".menu-icon").textContent = "☰";
});


menuButton.addEventListener("click", () => {

    const isOpen =
        menuButton.getAttribute("aria-expanded") === "true";

    menuButton.setAttribute("aria-expanded", String(!isOpen));

    menuButton.setAttribute(
        "aria-label",
        isOpen ? "Open navigation" : "Close navigation"
    );

    menuButton.querySelector(".menu-icon").textContent =
        isOpen ? "☰" : "×";

    navigation.classList.toggle("open", !isOpen);
});


document.querySelector("#current-year").textContent =
    new Date().getFullYear();


document.querySelector("#last-modified").textContent =
    `Last Modified: ${document.lastModified}`;


displayTemples(temples);


navigation.querySelector('[data-filter="home"]').classList.add("active");
