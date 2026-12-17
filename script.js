
// TRC TECH WEBSITE

// Automatically update copyright year
const copyright = document.querySelector(".copyright-text");

if (copyright) {
    copyright.innerHTML =
        `&copy; ${new Date().getFullYear()} TRC TECH. All Rights Reserved.`;
}

// WhatsApp contact function
function contactWhatsApp() {
    const phoneNumber = "254746951514";
    const message = "Hello TRC TECH, I would like to enquire about your services.";

    const whatsappURL =
        `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank");
}

// Welcome message
console.log("Welcome to TRC TECH - Technology Made Simple!");
