let topBtn = document.getElementById("topBtn");

window.onscroll = function () {
    if (window.scrollY > 300) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }
};

function goToTop() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


function showCity(cityId, clickedBtn) {
    let allCities = document.querySelectorAll(".city-box");
    for (let i = 0; i < allCities.length; i++) {
        allCities[i].style.display = "none";
    }

    
    document.getElementById(cityId).style.display = "block";

    let allBtns = document.querySelectorAll(".tab-btn");
    for (let i = 0; i < allBtns.length; i++) {
        allBtns[i].classList.remove("active");
    }

    clickedBtn.classList.add("active");
}


// PLACES PAGE: WHATSAPP ENQUIRY FORM
function sendToWhatsApp(event) {
    event.preventDefault();

    let name = document.getElementById("name").value;
    let phone = document.getElementById("phone").value;
    let city = document.getElementById("city").value;
    let date = document.getElementById("date").value;
    let travellers = document.getElementById("travellers").value;
    let duration = document.getElementById("duration").value;
    let budget = document.getElementById("budget").value;
    let note = document.getElementById("note").value || "None";

    let message =
        "Hello YatraMate! New Trip Enquiry:\n\n" +
        "Name: " + name + "\n" +
        "Phone: " + phone + "\n" +
        "Destination: " + city + "\n" +
        "Travel Date: " + date + "\n" +
        "Travellers: " + travellers + "\n" +
        "Duration: " + duration + "\n" +
        "Budget: " + budget + "\n" +
        "Special Note: " + note;

    // Yahan apna 10-digit WhatsApp number daal dena (91 ke baad, bina + ya space ke)
    let whatsappNumber = "917267979233";

    let url = "https://wa.me/" + whatsappNumber + "?text=" + encodeURIComponent(message);
    window.open(url, "_blank");
}