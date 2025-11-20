// Sets current year in Footer
document.getElementById("year").textContent = new Date().getFullYear();

// Today's formatted date (e.g. 16 Nov 2025)
const d = new Date();
const options = { day: "2-digit", month: "short", year: "numeric" };
document.getElementById("today").textContent = d.toLocaleDateString("en-GB", options);

