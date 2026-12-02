import { modsData, gamesData } from './data.js';

document.addEventListener("DOMContentLoaded", function() {

    const urlParams = new URLSearchParams(window.location.search);
    const gameId = urlParams.get('id');

    const currentGame = gamesData.find(function(g) {
        return g.id === gameId;
    });
    
    const titleElement = document.getElementById("game-page-title");

    if (!currentGame) {
        titleElement.textContent = "Игра не найдена";
        return; 
    }

    titleElement.textContent = "Моды для " + currentGame.title;
    document.title = "Моды для " + currentGame.title;
    
    document.documentElement.style.setProperty('--current-game-bg', `url('${currentGame.bgImage}')`);

    const gameMods = modsData.filter(function(mod) {
        return mod.game === currentGame.title;
    });

    const trendingMods = gameMods.filter(function(mod) {
        return mod.isTrending === true;
    });
    
    const popularMods = [...gameMods].sort(function(a, b) {
        return b.downloads - a.downloads;
    });
    
    const latestMods = [...gameMods].sort(function(a, b) {
        return new Date(b.dateAdded) - new Date(a.dateAdded);
    });

    function createModCard(mod) {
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
        return card;
    }

    // 7. Отрисовка секций
    const trendingGrid = document.getElementById("trending-mods-grid");
    const popularGrid = document.getElementById("popular-mods-grid");
    const latestGrid = document.getElementById("latest-mods-grid");

    if (trendingMods.length > 0) {
        trendingMods.forEach(function(mod) {
            trendingGrid.appendChild(createModCard(mod));
        });
    } else {
        trendingGrid.innerHTML = "<p style='color: #9daac1;'>Пока нет трендовых модов.</p>";
    }

    if (popularMods.length > 0) {
        popularMods.slice(0, 4).forEach(function(mod) {
            popularGrid.appendChild(createModCard(mod));
        });
    } else {
        popularGrid.innerHTML = "<p style='color: #9daac1;'>Пока нет популярных модов.</p>";
    }

    if (latestMods.length > 0) {
        latestMods.slice(0, 4).forEach(function(mod) {
            latestGrid.appendChild(createModCard(mod));
        });
    } else {
        latestGrid.innerHTML = "<p style='color: #9daac1;'>Пока нет новых модов.</p>";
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
                        item.innerHTML = `
                            <img src="${game.image}" alt="">
                            <span><strong>[Игра]</strong> ${game.title}</span>
                        `;
                        item.addEventListener("click", function() {
                            window.location.href = `game.html?id=${game.id}`;
                        });
                        suggestionsBox.appendChild(item);
                    });

                    matchingMods.forEach(function(mod) {
                        const item = document.createElement("div");
                        item.className = "suggestion-item";
                        item.innerHTML = `
                            <img src="${mod.images[0]}" alt="">
                            <span>[Мод] ${mod.title}</span>
                        `;
                        item.addEventListener("click", function() {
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

        document.addEventListener("click", function(e) {
            if (!e.target.closest(".header__search")) {
                suggestionsBox.classList.remove("active");
            }
        });
    }
});