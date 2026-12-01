import { modsData, gamesData } from './data.js';

document.addEventListener("DOMContentLoaded", () => {
    
    const slides = document.querySelectorAll(".slide");
    const indicators = document.querySelectorAll(".indicator");
    const nextBtn = document.querySelector("#next-slide");
    const prevBtn = document.querySelector("#prev-slide");
    
    let currentSlideIndex = 0;
    let autoPlayInterval;

    slides.forEach((slide, index) => {
        slide.style.cursor = "pointer"; 
        
        slide.addEventListener("click", (e) => {
            if (e.target.closest(".carousel-btn")) return;
            if (gamesData[index]) {
                window.location.href = `game.html?id=${gamesData[index].id}`;
            }
        });
    });

    function showSlide(index) {
        if (index >= slides.length) index = 0;
        if (index < 0) index = slides.length - 1;
        
        currentSlideIndex = index;
        
        slides.forEach((slide, i) => slide.classList.toggle("active", i === currentSlideIndex));
        indicators.forEach((ind, i) => ind.classList.toggle("active", i === currentSlideIndex));
    }

    function startAutoPlay() {
        autoPlayInterval = setInterval(() => showSlide(currentSlideIndex + 1), 10000);
    }
    
    function resetAutoPlay() {
        clearInterval(autoPlayInterval);
        startAutoPlay();
    }

    nextBtn.addEventListener("click", (e) => { 
        e.stopPropagation(); 
        showSlide(currentSlideIndex + 1); 
        resetAutoPlay(); 
    });
    
    prevBtn.addEventListener("click", (e) => { 
        e.stopPropagation(); 
        showSlide(currentSlideIndex - 1); 
        resetAutoPlay(); 
    });
    
    indicators.forEach((ind, i) => ind.addEventListener("click", (e) => { 
        e.stopPropagation(); 
        showSlide(i); 
        resetAutoPlay(); 
    }));
    
    startAutoPlay();

    const gamesGrid = document.querySelector("#games-grid");
    
    if (gamesGrid) {
        gamesData.forEach(game => {
            const gameCard = document.createElement("a");
            gameCard.className = "game-card";
            gameCard.href = `game.html?id=${game.id}`;
            
            gameCard.innerHTML = `
                <img src="${game.image}" alt="${game.title}">
                <div class="game-card__title">${game.title}</div>
            `;
            gamesGrid.appendChild(gameCard);
        });
    }


    const latestModsGrid = document.querySelector("#latest-mods-grid");
    
    if (latestModsGrid) {
        const latestMods = modsData.slice(0, 4); 
        
        latestMods.forEach(mod => {
            const card = document.createElement("a");
            card.className = "mod-card";
            card.href = `mod.html?id=${mod.id}`;
            
            card.innerHTML = `
                <img src="${mod.images[0]}" alt="${mod.title}">
                <div class="mod-card__content">
                    <h3>${mod.title}</h3>
                    <p>Игра: ${mod.game}</p>
                    <span class="mod-card__category">${mod.category}</span>
                </div>
            `;
            latestModsGrid.appendChild(card);
        });
    }


    const searchInput = document.querySelector("#search-input");
    const suggestionsBox = document.querySelector("#search-suggestions");

    if (searchInput && suggestionsBox) {
        searchInput.addEventListener("input", (e) => {
            const query = e.target.value.toLowerCase().trim();
            suggestionsBox.innerHTML = ""; 

            if (query.length > 0) {
                const matchingGames = gamesData.filter(g => g.title.toLowerCase().includes(query));
                const matchingMods = modsData.filter(m => m.title.toLowerCase().includes(query));

                if (matchingGames.length > 0 || matchingMods.length > 0) {
                    suggestionsBox.classList.add("active");
                    
                    matchingGames.forEach(game => {
                        const item = document.createElement("div");
                        item.className = "suggestion-item";
                        item.innerHTML = `
                            <img src="${game.image}" alt="">
                            <span><strong>[Игра]</strong> ${game.title}</span>
                        `;
                        item.addEventListener("click", () => {
                            window.location.href = `game.html?id=${game.id}`;
                        });
                        suggestionsBox.appendChild(item);
                    });

                    matchingMods.forEach(mod => {
                        const item = document.createElement("div");
                        item.className = "suggestion-item";
                        item.innerHTML = `
                            <img src="${mod.images[0]}" alt="">
                            <span>[Мод] ${mod.title}</span>
                        `;
                        item.addEventListener("click", () => {
                            window.location.href = `mod.html?id=${mod.id}`;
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

        document.addEventListener("click", (e) => {
            if (!e.target.closest(".header__search")) {
                suggestionsBox.classList.remove("active");
            }
        });
    }
});