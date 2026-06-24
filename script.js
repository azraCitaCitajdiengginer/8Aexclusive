// ===============================
// DARK MODE
// ===============================

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){
        themeBtn.textContent = "☀️";
        localStorage.setItem("theme","dark");
    }else{
        themeBtn.textContent = "🌙";
        localStorage.setItem("theme","light");
    }

});

// Simpan tema

if(localStorage.getItem("theme") === "dark"){

    document.body.classList.add("dark");
    themeBtn.textContent = "☀️";

}


// ===============================
// POPUP FOTO ALBUM
// ===============================

const popup = document.getElementById("popup");
const popupImg = document.getElementById("popup-img");

document.querySelectorAll(".album img").forEach(img => {

    img.addEventListener("click", () => {

        popup.style.display = "flex";
        popupImg.src = img.src;

    });

});

// Tutup popup saat klik area gelap

popup.addEventListener("click", () => {

    popup.style.display = "none";

});


// ===============================
// ANIMASI SCROLL
// ===============================

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

});

document.querySelectorAll(".hidden").forEach((el) => {

    observer.observe(el);

});


// ===============================
// BACK TO TOP
// ===============================

const topBtn = document.querySelector(".top-btn");

window.addEventListener("scroll", () => {

    if(window.scrollY > 400){

        topBtn.style.opacity = "1";

    }else{

        topBtn.style.opacity = "0";

    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// ===============================
// SMOOTH NAVIGATION
// ===============================

document.querySelectorAll('nav a').forEach(link => {

    link.addEventListener('click', function(e){

        e.preventDefault();

        const target = document.querySelector(this.getAttribute('href'));

        target.scrollIntoView({
            behavior: 'smooth'
        });

    });

});


// ===============================
// EFEK KETIK DI HERO
// ===============================

const text = "Tahun Ajaran 2025/2026";
let index = 0;

const typingTarget = document.getElementById("typing");

function typingEffect(){

    if(!typingTarget) return;

    if(index < text.length){

        typingTarget.textContent += text.charAt(index);

        index++;

        setTimeout(typingEffect, 100);

    }

}

typingEffect();


// ===============================
// TAHUN OTOMATIS FOOTER
// ===============================

const year = document.getElementById("year");

if(year){

    year.textContent = new Date().getFullYear();

}