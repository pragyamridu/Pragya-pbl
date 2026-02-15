// Firebase Config (keep if needed later)
const firebaseConfig = {
  apiKey: "AIzaSyBIYhPaUfakThH1dAOLck05Ty1uikYTSCM",
  authDomain: "smartmeet-4fcf9.firebaseapp.com",
  projectId: "smartmeet-4fcf9",
  storageBucket: "smartmeet-4fcf9.firebasestorage.app",
  messagingSenderId: "522662041548",
  appId: "1:522662041548:web:75f63afad95fb97e072f69"
};

// SmartMeet Toggle Animation
const title = document.getElementById("title");

setInterval(() => {
    title.classList.toggle("zoom");
}, 800);


// ===============================
// Toggle Between Email & Phone
// ===============================

function showPhoneLogin() {
    document.getElementById("emailLogin").style.display = "none";
    document.getElementById("phoneLogin").style.display = "block";
    document.getElementById("message").textContent = "";
}

function showEmailLogin() {
    document.getElementById("phoneLogin").style.display = "none";
    document.getElementById("emailLogin").style.display = "block";
    document.getElementById("message").textContent = "";
}


// ===============================
// Updated Login Function
// ===============================

function login() {

    const emailSectionVisible =
        document.getElementById("emailLogin").style.display !== "none";

    const message = document.getElementById("message");

    // ===== EMAIL LOGIN =====
    if (emailSectionVisible) {

        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value.trim();

        if (email === "" || password === "") {
            message.style.color = "red";
            message.textContent = "Please fill all fields!";
            return;
        }

        if (email === "admin@smartmeet.com" && password === "123456") {
            message.style.color = "green";
            message.textContent = "Email Login Successful!";
           setTimeout(() => {
           window.location.href = "dashboard.html";
           }, 1000);

        } else {
            message.style.color = "red";
            message.textContent = "Invalid Email or Password";
        }

    }

    // ===== PHONE LOGIN =====
    else {

        const phone = document.getElementById("phone").value.trim();
        const otp = document.getElementById("otp").value.trim();

        if (phone === "" || otp === "") {
            message.style.color = "red";
            message.textContent = "Enter phone and OTP!";
            return;
        }

        // Simulated OTP (1234)
        if (otp === "1234") {
            message.style.color = "green";
            message.textContent = "Phone Login Successful!";
            setTimeout(() => {
            window.location.href = "dashboard.html";
           }, 1000);
        } else {
            message.style.color = "red";
            message.textContent = "Invalid OTP";
        }
    }
}
