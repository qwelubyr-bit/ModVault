import { modsData, gamesData } from './data.js';

document.addEventListener("DOMContentLoaded", function() {
    

    const heroTrack = document.getElementById("hero-slider-track");
    const heroCounter = document.getElementById("hero-counter");
    const heroPrev = document.getElementById("hero-prev");
    const heroNext = document.getElementById("hero-next");
    const heroPagination = document.getElementById("hero-pagination");

    if (heroTrack && gamesData.length > 0) {
        let currentHeroIndex = 0;

        gamesData.forEach((game, index) => {
            // Слайд
            const slide = document.createElement("a");
            slide.className = "hero-slide";
            slide.href = "Pages/game.html?id=" + game.id;
            slide.style.backgroundImage = `url('${game.bgImage}')`; 
            
            slide.innerHTML = `
                <div class="hero-slide__content">
                    <h2 class="hero-slide__title">${game.title}</h2>
                </div>
            `;
            heroTrack.appendChild(slide);

            const line = document.createElement("div");
            line.className = `hero-pagination-line ${index === 0 ? 'active' : ''}`;
            line.addEventListener("click", () => goToHeroSlide(index));
            heroPagination.appendChild(line);
        });

        const heroLines = document.querySelectorAll(".hero-pagination-line");
        const heroSlides = document.querySelectorAll(".hero-slide");


        function goToHeroSlide(index) {
            if (index < 0) index = gamesData.length - 1;
            if (index >= gamesData.length) index = 0;

            currentHeroIndex = index;

            heroTrack.style.transform = `translateX(-${index * 100}%)`;

            const currentNum = (index + 1).toString().padStart(2, '0');
            const totalNum = gamesData.length.toString().padStart(2, '0');
            heroCounter.textContent = `${currentNum} / ${totalNum}`;

            heroLines.forEach((line, i) => {
                line.classList.toggle("active", i === index);
            });
        }

        heroPrev.addEventListener("click", () => goToHeroSlide(currentHeroIndex - 1));
        heroNext.addEventListener("click", () => goToHeroSlide(currentHeroIndex + 1));

        let heroInterval = setInterval(() => {
            goToHeroSlide(currentHeroIndex + 1);
        }, 10000);

        const resetHeroTimer = () => {
            clearInterval(heroInterval);
            heroInterval = setInterval(() => {
                goToHeroSlide(currentHeroIndex + 1);
            }, 10000);
        };

        heroPrev.addEventListener("click", resetHeroTimer);
        heroNext.addEventListener("click", resetHeroTimer);
        heroPagination.addEventListener("click", resetHeroTimer);
    }

    const gamesSliderTrack = document.querySelector("#games-slider-track");
    const slideUpBtn = document.querySelector("#slide-up");
    const slideDownBtn = document.querySelector("#slide-down");
    const startBtn = document.querySelector("#start-game-btn");
    const countEl = document.getElementById("games-count");
    
    if (gamesSliderTrack && gamesData.length > 0) {
        let activeIndex = 0;
        const CARD_TOTAL_HEIGHT = 480; 

        gamesData.forEach(function(game, index) {
            const num = (index + 1).toString().padStart(2, '0');
            
            const gameCard = document.createElement("a");
            gameCard.className = "game-card";
            gameCard.href = "#"; 
            gameCard.dataset.index = index;

              gameCard.innerHTML = `
                <div class="game-card__bg" style="background-image: url('${game.image}')"></div>
                <div class="game-card__overlay"></div>
                <div class="game-card__inner">
                    <div class="game-card__top">
                        <span class="game-card__badge">DATABASE ENTRY</span>
                        <span class="game-card__status">AVAILABLE</span>
                    </div>
                    <div class="game-card__bottom">
                        <p class="game-card__archive">GAME ARCHIVE // ${num}</p>
                        <h3 class="game-card__title">${game.title}</h3>
                        <p class="game-card__desc">${game.description}</p>
                        <div class="game-card__divider"></div>
                        <p class="game-card__action">PRESS START OR CLICK</p>
                        <p class="game-card__subaction">SELECT TO CONTINUE</p>
                    </div>
                </div>
            `;

            gameCard.addEventListener("click", function(e) {
                e.preventDefault();
                if (activeIndex === index) {
                    window.location.href = "Pages/game.html?id=" + game.id;
                } else {
                    selectGame(index);
                }
            });

            gamesSliderTrack.appendChild(gameCard);
        });

        const cards = document.querySelectorAll(".game-card");

        function selectGame(index) {
            if (index < 0) index = gamesData.length - 1;
            if (index >= gamesData.length) index = 0;
            
            activeIndex = index;

            gamesSliderTrack.style.transform = `translateY(-${index * CARD_TOTAL_HEIGHT}px)`;

            cards.forEach((card, i) => {
                if (i === index) {
                    card.classList.add("active");
                } else {
                    card.classList.remove("active");
                }
            });

            startBtn.href = "Pages/game.html?id=" + gamesData[index].id;

            if (countEl) {
                const currentNum = (index + 1).toString().padStart(2, '0');
                const totalNum = gamesData.length.toString().padStart(2, '0');
                countEl.textContent = `${currentNum} / ${totalNum}`;
            }
        }

        selectGame(0);

        slideUpBtn.addEventListener("click", () => selectGame(activeIndex - 1));
        slideDownBtn.addEventListener("click", () => selectGame(activeIndex + 1));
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
                            window.location.href = "Pages/game.html?id=" + game.id;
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
                            window.location.href = "Pages/mod.html?id=" + mod.id;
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