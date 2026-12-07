import { modsData, gamesData } from './data.js';

document.addEventListener("DOMContentLoaded", function() {
    const urlParams = new URLSearchParams(window.location.search);
    const modId = urlParams.get('id');
    
    const currentMod = modsData.find(mod => mod.id === modId);

    if (currentMod) {
        const currentGame = gamesData.find(g => g.title === currentMod.game);

        document.title = currentMod.title;
        
        document.getElementById("mod-title").textContent = currentMod.title;
        document.getElementById("mod-author").textContent = currentMod.author;
        document.getElementById("mod-category").textContent = currentMod.category;
        document.getElementById("mod-downloads").textContent = currentMod.downloads.toLocaleString(); // Возвращаем статистику
        document.getElementById("mod-full-desc").textContent = currentMod.description;
        document.getElementById("mod-short-desc").textContent = currentMod.description.substring(0, 100) + "...";
        document.getElementById("download-link").href = currentMod.downloadLink;

        document.getElementById("breadcrumb-mod-title").textContent = currentMod.title.toUpperCase();
        
        const gameBreadcrumbLink = document.getElementById("breadcrumb-game-link");
        gameBreadcrumbLink.textContent = currentMod.game.toUpperCase();
        if (currentGame) {
            gameBreadcrumbLink.href = `game.html?id=${currentGame.id}`;
            if (currentGame.descBg) {
                document.getElementById("mod-info-bg").style.backgroundImage = `url('../${currentGame.descBg}')`;
            }
        }

        const favoriteBtn = document.getElementById("favorite-btn");
        const favBtnText = document.getElementById("fav-btn-text");

        let favorites = JSON.parse(localStorage.getItem("checkpoint_favorites")) || [];


        function updateFavoriteButton() {
            if (favorites.includes(currentMod.id)) {
  
                favBtnText.textContent = "REMOVE FROM FAVORITES";
                favoriteBtn.classList.add("is-favorite");
            } else {
                favBtnText.textContent = "ADD TO FAVORITES";
                favoriteBtn.classList.remove("is-favorite");
            }
        }


        updateFavoriteButton();

        favoriteBtn.addEventListener("click", () => {
            if (favorites.includes(currentMod.id)) {
                favorites = favorites.filter(id => id !== currentMod.id);
            } else {
                favorites.push(currentMod.id);
            }
     
            localStorage.setItem("checkpoint_favorites", JSON.stringify(favorites));
      
            updateFavoriteButton();
        });

        const mainImage = document.getElementById("main-image");
        const thumbsContainer = document.getElementById("thumbs-container");
        const prevBtn = document.getElementById("gallery-prev");
        const nextBtn = document.getElementById("gallery-next");
        let currentImgIndex = 0;

        function updateMainImage(index) {
            if (index < 0) index = currentMod.images.length - 1;
            if (index >= currentMod.images.length) index = 0;
            
            currentImgIndex = index;
            mainImage.src = "../" + currentMod.images[currentImgIndex];

            const thumbs = document.querySelectorAll(".mod-thumb");
            thumbs.forEach((t, i) => {
                t.classList.toggle("active", i === currentImgIndex);
            });
        }

        currentMod.images.forEach(function(imgSrc, index) {
            const thumbImg = document.createElement("img");
            thumbImg.src = "../" + imgSrc;
            thumbImg.className = "mod-thumb";
            
            if (index === 0) thumbImg.classList.add("active");
            thumbImg.addEventListener("click", () => updateMainImage(index));
            thumbsContainer.appendChild(thumbImg);
        });

        prevBtn.addEventListener("click", () => updateMainImage(currentImgIndex - 1));
        nextBtn.addEventListener("click", () => updateMainImage(currentImgIndex + 1));
        updateMainImage(0);

    } else {

    }
});