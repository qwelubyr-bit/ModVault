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
        document.getElementById("mod-downloads").textContent = currentMod.downloads.toLocaleString();
        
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
        const container = document.querySelector(".mod-page-container");
        container.innerHTML = "";
        
        const errorTitle = document.createElement("h1");
        errorTitle.className = "error-title";
        errorTitle.textContent = "Мод не найден 😢";
        
        const errorAction = document.createElement("div");
        errorAction.className = "error-action";
        
        const backLink = document.createElement("a");
        backLink.href = "index.html";
        backLink.className = "back-btn";
        backLink.textContent = "Вернуться в каталог";
        
        errorAction.appendChild(backLink);
        container.appendChild(errorTitle);
        container.appendChild(errorAction);
    }
});