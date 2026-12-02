import { modsData } from './data.js';

document.addEventListener("DOMContentLoaded", function() {
    const urlParams = new URLSearchParams(window.location.search);
    const modId = urlParams.get('id');
    
    const currentMod = modsData.find(function(mod) {
        return mod.id === modId;
    });

    if (currentMod) {
        document.title = currentMod.title;
        
        document.getElementById("mod-title").textContent = currentMod.title;
        document.getElementById("mod-game").textContent = currentMod.game;
        document.getElementById("mod-author").textContent = currentMod.author;
        document.getElementById("mod-category").textContent = currentMod.category;
        document.getElementById("mod-description").textContent = currentMod.description;
        
        document.getElementById("download-link").href = currentMod.downloadLink;

        const mainImage = document.getElementById("main-image");
        const thumbsContainer = document.getElementById("thumbs-container");

        mainImage.src = currentMod.images[0];

        currentMod.images.forEach(function(imgSrc, index) {
            const thumbImg = document.createElement("img");
            thumbImg.src = imgSrc;
            thumbImg.className = "mod-gallery__thumb";
            
            if (index === 0) {
                thumbImg.classList.add("active");
            }

            thumbImg.addEventListener("click", function() {
                mainImage.src = imgSrc;
                
                const allThumbs = document.querySelectorAll(".mod-gallery__thumb");
                allThumbs.forEach(function(t) {
                    t.classList.remove("active");
                });
                
                thumbImg.classList.add("active");
            });

            thumbsContainer.appendChild(thumbImg);
        });

    } else {
        document.querySelector(".mod-page").innerHTML = `
            <h1 style="text-align:center; margin-top:50px; color:white;">Мод не найден 😢</h1>
            <div style="text-align:center; margin-top:20px;">
                <a href="index.html" class="back-btn">Вернуться в каталог</a>
            </div>
        `;
    }
});