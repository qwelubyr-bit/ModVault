import { modsData, gamesData } from './data.js';

document.addEventListener("DOMContentLoaded", function() {
    
    const slides = document.querySelectorAll(".slide");
    const indicators = document.querySelectorAll(".indicator");
    const nextBtn = document.querySelector("#next-slide");
    const prevBtn = document.querySelector("#prev-slide");
    
    let currentSlideIndex = 0;
    let autoPlayInterval;

    slides.forEach(function(slide, index) {
        slide.addEventListener("click", function(e) {
            if (e.target.closest(".carousel-btn")) return;
            if (gamesData[index]) {
                window.location.href = "game.html?id=" + gamesData[index].id;
            }
        });
    });

    function showSlide(index) {
        if (index >= slides.length) index = 0;
        if (index < 0) index = slides.length - 1;
        
        currentSlideIndex = index;
        
        slides.forEach(function(slide, i) {
            slide.classList.toggle("active", i === currentSlideIndex);
        });
        indicators.forEach(function(ind, i) {
            ind.classList.toggle("active", i === currentSlideIndex);
        });
    }

    function startAutoPlay() {
        autoPlayInterval = setInterval(function() {
            showSlide(currentSlideIndex + 1);
        }, 10000);
    }
    
    function resetAutoPlay() {
        clearInterval(autoPlayInterval);
        startAutoPlay();
    }

    nextBtn.addEventListener("click", function(e) { 
        e.stopPropagation(); 
        showSlide(currentSlideIndex + 1); 
        resetAutoPlay(); 
    });
    
    prevBtn.addEventListener("click", function(e) { 
        e.stopPropagation(); 
        showSlide(currentSlideIndex - 1); 
        resetAutoPlay(); 
    });
    
    indicators.forEach(function(ind, i) {
        ind.addEventListener("click", function(e) { 
            e.stopPropagation(); 
            showSlide(i); 
            resetAutoPlay(); 
        });
    });
    
    startAutoPlay();

    const gamesGrid = document.querySelector("#games-grid");
    
    if (gamesGrid) {
        gamesData.forEach(function(game) {
            const gameCard = document.createElement("a");
            gameCard.className = "game-card";
            gameCard.href = "game.html?id=" + game.id;
            
            const img = document.createElement("img");
            img.src = game.image;
            img.alt = game.title;
            
            const title = document.createElement("div");
            title.className = "game-card__title";
            title.textContent = game.title;
            
            gameCard.appendChild(img);
            gameCard.appendChild(title);
            gamesGrid.appendChild(gameCard);
        });
    }

    const searchInput = document.querySelector("#search-input");
    const suggestionsBox = document.querySelector("#search-suggestions");

    if (searchInput && suggestionsBox) {
        searchInput.addEventListener("input", function(e) {
            const query = e.target.value.toLowerCase().trim();
            suggestionsBox.innerHTML = ""; 

            if (query.length > 0) {
                const matchingGames = gamesData.filter(function(g) {
                    return g.title.toLowerCase().includes(query);
                });
                const matchingMods = modsData.filter(function(m) {
                    return m.title.toLowerCase().includes(query);
                });

                if (matchingGames.length > 0 || matchingMods.length > 0) {
                    suggestionsBox.classList.add("active");
                    
                    matchingGames.forEach(function(game) {
                        const item = document.createElement("div");
                        item.className = "suggestion-item";
                        
                        const img = document.createElement("img");
                        img.src = game.image;
                        img.alt = "";
                        
                        const span = document.createElement("span");
                        span.innerHTML = "<strong>[Игра]</strong> " + game.title;
                        
                        item.appendChild(img);
                        item.appendChild(span);
                        
                        item.addEventListener("click", function() {
                            window.location.href = "game.html?id=" + game.id;
                        });
                        suggestionsBox.appendChild(item);
                    });

                    matchingMods.forEach(function(mod) {
                        const item = document.createElement("div");
                        item.className = "suggestion-item";
                        
                        const img = document.createElement("img");
                        img.src = mod.images[0];
                        img.alt = "";
                        
                        const span = document.createElement("span");
                        span.textContent = "[Мод] " + mod.title;
                        
                        item.appendChild(img);
                        item.appendChild(span);
                        
                        item.addEventListener("click", function() {
                            window.location.href = "mod.html?id=" + mod.id;
                        });
                        suggestionsBox.appendChild(item);
                    });
                } else {
                    suggestionsBox.classList.remove("active");
                }
            } else {
                suggestionsBox.classList.remove("active");
            }
        });

        document.addEventListener("click", function(e) {
            if (!e.target.closest(".header__search")) {
                suggestionsBox.classList.remove("active");
            }
        });
    }
});