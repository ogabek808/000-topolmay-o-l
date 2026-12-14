// // 1. Slayddagi rasmlar ro'yxati (massiv)
// const images = [
//   "https://picsum.photos/id/1015/600/360", // 0-indeks
//   "https://picsum.photos/id/1016/600/360", // 1-indeks
//   "https://picsum.photos/id/1018/600/360", // 2-indeks
//   "https://picsum.photos/id/1020/600/360"  // 3-indeks
// ];

// // 2. Kerakli HTML elementlarni DOM dan ushlab olamiz
// const carousel = document.querySelector(".carousel");
// const slideImg = document.querySelector("#slide-img");
// const prevBtn = document.querySelector("#prev-btn");
// const nextBtn = document.querySelector("#next-btn");
// const dotsContainer = document.querySelector("#dots");

// // 3. Hozir qaysi rasm ko'rinib turganini saqlovchi hisoblagich (0 dan boshlanadi)
// let currentIndex = 0;

// // 4. Avtomatik aylanish (autoplay) taymerini saqlash uchun o'zgaruvchi
// let autoPlayTimer = null;

// // 5. Rasmlar soniga qarab pastki nuqtalarni (indicators) yaratib olamiz
// images.forEach((_, index) => {
//   const dot = document.createElement("span"); // Yangi <span> nuqta yaratamiz
//   dot.classList.add("dot"); // CSS dagi .dot stilini beramiz

//   // Qaysi nuqta bosilsa, o'sha indeksdagi rasmga o'tadi
//   dot.addEventListener("click", () => {
//     currentIndex = index;
//     renderSlide(); // Ekranni yangilaymiz
//   });

//   dotsContainer.append(dot); // Nuqtani HTML ga qo'shamiz
// });

// // Yaratilgan barcha nuqtalarni bitta ro'yxat qilib olamiz
// const allDots = document.querySelectorAll(".dot");

// // 6. Asosiy ko'rsatish funksiyasi: rasm va aktiv nuqtani yangilaydi
// function renderSlide() {
//   slideImg.src = images[currentIndex]; // Hozirgi indeksdagi rasm manzilini <img> ga beradi

//   // Barcha nuqtalardan 'active' klassini olib tashlaymiz, faqat hozirgisiga qo'shamiz
//   allDots.forEach((dot, index) => {
//     if (index === currentIndex) {
//       dot.classList.add("active"); // Hozirgi slayd nuqtasi yonadi
//     } else {
//       dot.classList.remove("active"); // Qolganlari o'chadi
//     }
//   });
// }

// // 7. Keyingi rasmga o'tish funksiyasi
// function nextSlide() {
//   currentIndex++; // Indeksni 1 taga oshiramiz

//   // Chegara nazorati: oxirgi rasmdan o'tib ketsa, yana 0-rasmga (boshiga) qaytaradi
//   // (Qisqa yo'li: currentIndex = (currentIndex + 1) % images.length;)
//   if (currentIndex >= images.length) {
//     currentIndex = 0;
//   }

//   renderSlide(); // Yangi rasm va nuqtani chiqaramiz
// }

// // 8. Oldingi rasmga qaytish funksiyasi
// function prevSlide() {
//   currentIndex--; // Indeksni 1 taga kamaytiramiz

//   // Chegara nazorati: 0 dan kichik bo'lib ketsa (-1), oxirgi rasmga o'tkazadi
//   if (currentIndex < 0) {
//     currentIndex = images.length - 1;
//   }

//   renderSlide();
// }

// // 9. Tugmalarga bosish hodisasini (click) ulaymiz
// nextBtn.addEventListener("click", nextSlide);
// prevBtn.addEventListener("click", prevSlide);

// // 10. Autoplay (har 3 sekundda o'zi almashishi) funksiyalari
// function startAutoPlay() {
//   clearInterval(autoPlayTimer); // Avval eski taymerni tozalaymiz (ustma-ust tushib tezlashib ketmasligi uchun!)
//   autoPlayTimer = setInterval(nextSlide, 3000); // Har 3000 ms (3 sek) da nextSlide ishlaydi
// }

// function stopAutoPlay() {
//   clearInterval(autoPlayTimer); // Taymerni to'xtatadi
// }

// // Sichqoncha karusel ustiga kelsa to'xtaydi, chiqib ketsa yana davom etadi
// carousel.addEventListener("mouseenter", stopAutoPlay);
// carousel.addEventListener("mouseleave", startAutoPlay);

// // 11. Sahifa ochilganda birinchi rasmni chiqaramiz va autoplay ni yoqamiz
// renderSlide();
// startAutoPlay();

const carouselSlide = document.querySelector('.carousel-slide');
const images = document.querySelectorAll('.carousel-slide img');

const prevBtn = document.querySelector('#prevBtn');
const nextBtn = document.querySelector('#nextBtn');

let counter = 0;
const size = images[0].clientWidth;

// Karuselni surish funksiyasi
function updateCarousel() {
    carouselSlide.style.transform = `translateX(${-size * counter}px)`;
}

// Keyingi rasmga o'tish
nextBtn.addEventListener('click', () => {
    if (counter >= images.length - 1) {
        counter = 0; // Boshiga qaytish
    } else {
        counter++;
    }
    carouselSlide.style.transition = "transform 0.5s ease-in-out";
    updateCarousel();
});

// Oldingi rasmga o'tish
prevBtn.addEventListener('click', () => {
    if (counter <= 0) {
        counter = images.length - 1; // Oxiriga o'tish
    } else {
        counter--;
    }
    carouselSlide.style.transition = "transform 0.5s ease-in-out";
    updateCarousel();
});