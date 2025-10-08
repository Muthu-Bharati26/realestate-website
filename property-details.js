document.addEventListener("DOMContentLoaded", function () {
    const urlParams = new URLSearchParams(window.location.search);

    document.getElementById("property-name").textContent = urlParams.get("name") || "N/A";
    document.getElementById("property-type").textContent = urlParams.get("type") || "N/A";
    document.getElementById("property-location").textContent = urlParams.get("location") || "N/A";
    document.getElementById("property-area").textContent = urlParams.get("area") || "N/A";
    document.getElementById("property-price").textContent = urlParams.get("price") || "N/A";
    document.getElementById("property-facing").textContent = urlParams.get("facing") || "Not specified";
    document.getElementById("property-road").textContent = urlParams.get("road") || "Unknown";
    document.getElementById("property-electricity").textContent = urlParams.get("electricity") || "No";
    document.getElementById("property-water").textContent = urlParams.get("water") || "No";
});
