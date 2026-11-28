const params = new URLSearchParams(window.location.search);

document.querySelector("#productName").textContent =
    params.get("productName") || "Not provided";

document.querySelector("#rating").textContent =
    params.get("rating") || "Not provided";

document.querySelector("#installationDate").textContent =
    params.get("installationDate") || "Not provided";

document.querySelector("#writtenReview").textContent =
    params.get("writtenReview") || "Not provided";

document.querySelector("#reviewerName").textContent =
    params.get("reviewerName") || "Anonymous";

const features = params.getAll("features");

document.querySelector("#features").textContent =
    features.length > 0 ? features.join(", ") : "None selected";

let reviewCount = Number(localStorage.getItem("reviewCount")) || 0;

reviewCount++;

localStorage.setItem("reviewCount", reviewCount);

document.querySelector("#reviewCounter").textContent = reviewCount;

document.querySelector("#lastModified").textContent =
    document.lastModified;
