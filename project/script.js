const travelInterests = [
    { value: "history", label: "History and heritage" },
    { value: "nature", label: "Nature and waterfalls" },
    { value: "wildlife", label: "Wildlife and national parks" },
    { value: "culture", label: "Culture and local experiences" }
];

function getSavedVisit() {
    const savedVisit = localStorage.getItem("discoverGhanaVisit");

    if (savedVisit) {
        try {
            return JSON.parse(savedVisit);
        } catch (error) {
            localStorage.removeItem("discoverGhanaVisit");
        }
    }

    return null;
}

function displaySavedVisit(visit) {
    const message = document.querySelector("#form-message");

    if (message && visit) {
        const interest = travelInterests.find(
            (item) => item.value === visit.interest
        );

        const interestLabel = interest
            ? interest.label
            : `your selected interests`;

        message.textContent =
            `Welcome back, ${visit.name}! Your saved interest is ${interestLabel}.`;
    }
}

function handleVisitForm(event) {
    event.preventDefault();

    const form = event.currentTarget;
    const message = document.querySelector("#form-message");

    const nameInput = document.querySelector("#visitor-name");
    const emailInput = document.querySelector("#visitor-email");
    const phoneInput = document.querySelector("#visitor-phone");
    const interestInput = document.querySelector("#interest");
    const travelMonthInput = document.querySelector("#travel-month");
    const visitorMessageInput = document.querySelector("#message");

    if (
        !form ||
        !message ||
        !nameInput ||
        !emailInput ||
        !phoneInput ||
        !interestInput ||
        !travelMonthInput ||
        !visitorMessageInput
    ) {
        return;
    }

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const phone = phoneInput.value.trim();
    const interest = interestInput.value;
    const travelMonth = travelMonthInput.value;
    const visitorMessage = visitorMessageInput.value.trim();

    if (!name || !email || !interest || !travelMonth) {
        message.textContent =
            `Please complete all required fields before submitting.`;
        return;
    }

    const selectedInterest = travelInterests.find(
        (item) => item.value === interest
    );

    if (!selectedInterest) {
        message.textContent =
            `Please select a valid travel interest.`;
        return;
    }

    const formattedName = name.replace(
        /\b\w/g,
        (letter) => letter.toUpperCase()
    );

    const visitDetails = {
        name: formattedName,
        email: email,
        phone: phone,
        interest: interest,
        travelMonth: travelMonth,
        message: visitorMessage
    };

    try {
        localStorage.setItem(
            "discoverGhanaVisit",
            JSON.stringify(visitDetails)
        );
    } catch (error) {
        message.textContent =
            `Sorry, your visit information could not be saved in this browser.`;
        return;
    }

    const interestLabels = travelInterests.map(
        (item) => item.label
    );

    const isKnownInterest = interestLabels.includes(
        selectedInterest.label
    );

    if (isKnownInterest) {
        message.textContent =
            `Thank you, ${formattedName}! Your interest in ${selectedInterest.label} has been saved in this browser.`;
    } else {
        message.textContent =
            `Thank you, ${formattedName}! Your visit interests have been saved.`;
    }

    form.reset();
}

const visitForm = document.querySelector("#visit-form");

if (visitForm) {
    visitForm.addEventListener("submit", handleVisitForm);
    displaySavedVisit(getSavedVisit());
}

const menuToggle = document.querySelector(".menu-toggle");
const mainNavigation = document.querySelector(".main-navigation");

if (menuToggle && mainNavigation) {
    menuToggle.addEventListener("click", () => {
        const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";

        menuToggle.setAttribute("aria-expanded", String(!isExpanded));

        menuToggle.setAttribute(
            "aria-label",
            isExpanded ? "Open navigation menu" : "Close navigation menu"
        );

        mainNavigation.classList.toggle("open");
    });

    const navigationLinks = mainNavigation.querySelectorAll("a");

    navigationLinks.forEach((link) => {
        link.addEventListener("click", () => {
            mainNavigation.classList.remove("open");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open navigation menu");
        });
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            mainNavigation.classList.remove("open");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open navigation menu");
        }
    });
}