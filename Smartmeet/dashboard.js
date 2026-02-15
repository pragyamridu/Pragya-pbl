
function toggleNotifications() {
    document.getElementById("notificationPanel").classList.toggle("active");
}


function toggleProfile() {
    document.getElementById("profilePanel").classList.toggle("active");
}

function logout() {
    window.location.href = "index.html";
}


const searchInput = document.getElementById("searchInput");
const dropdown = document.getElementById("searchDropdown");

searchInput.addEventListener("focus", () => {
    dropdown.style.display = "block";
});

searchInput.addEventListener("blur", () => {
    setTimeout(() => {
        dropdown.style.display = "none";
    }, 200);
});
function openMap() {

    if (navigator.geolocation) {

        navigator.geolocation.getCurrentPosition(function(position) {

            const latitude = position.coords.latitude;
            const longitude = position.coords.longitude;
            const googleMapsURL = `https://www.google.com/maps?q=${latitude},${longitude}`;

            window.open(googleMapsURL, "_blank");

        }, function(error) {
            alert("Location access denied or unavailable.");
        });

    } else {
        alert("Geolocation is not supported by this browser.");
    }
}
function openAI() {
    window.location.href = "ai-help.html";
}


