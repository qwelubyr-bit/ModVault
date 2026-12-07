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
    document.documentElement.style.setProperty('--current-game-bg', "url('" + currentGame.bgImage + "')");

    const gameMods = modsData.filter(function(mod) {
        return mod.game === currentGame.title;
    });

    const categoriesList = document.getElementById("categories-list");
    const categories = ["Все"];
    
    gameMods.forEach(function(mod) {
        if (categories.indexOf(mod.category) === -1) {
            categories.push(mod.category);
        }
    });

    categories.forEach(function(cat) {
        const li = document.createElement("li");
        li.className = "sidebar__item";
        li.textContent = cat;
        categoriesList.appendChild(li);
    });

    const trendingMods = gameMods.filter(function(mod) {
        return mod.isTrending === true;
    });

    const popularMods = gameMods.slice().sort(function(a, b) {
        return b.downloads - a.downloads;
    });

    const latestMods = gameMods.slice().sort(function(a, b) {
        return new Date(b.dateAdded) - new Date(a.dateAdded);
    });

    function createModListItem(mod) {
        const card = document.createElement("a");
        card.className = "mod-list__item";
        card.href = "mod.html?id=" + mod.id;
        
        const imgWrapper = document.createElement("div");
        imgWrapper.className = "mod-list__image-wrapper";
        const img = document.createElement("img");
        img.src = mod.images[0];
        img.alt = mod.title;
        imgWrapper.appendChild(img);

        const info = document.createElement("div");
        info.className = "mod-list__info";

        const title = document.createElement("h3");
        title.className = "mod-list__title";
        title.textContent = mod.title;

        const desc = document.createElement("p");
        desc.className = "mod-list__desc";
        desc.textContent = mod.description;

        const meta = document.createElement("div");
        meta.className = "mod-list__meta";

        const author = document.createElement("span");
        author.className = "mod-list__author";
        author.textContent = "Автор: " + mod.author;

        const category = document.createElement("span");
        category.className = "mod-list__category";
        category.textContent = mod.category;

        const downloads = document.createElement("span");
        downloads.className = "mod-list__downloads";
        downloads.textContent = "⬇ " + mod.downloads.toLocaleString();

        meta.appendChild(author);
        meta.appendChild(category);
        meta.appendChild(downloads);

        info.appendChild(title);
        info.appendChild(desc);
        info.appendChild(meta);

        card.appendChild(imgWrapper);
        card.appendChild(info);

        return card;
    }

    function renderList(data, containerId, limit) {
        const container = document.getElementById(containerId);
        if (data.length > 0) {
            let itemsToRender = data;
            if (limit) {
                itemsToRender = data.slice(0, limit);
            }
            itemsToRender.forEach(function(mod) {
                container.appendChild(createModListItem(mod));
            });
        } else {
            const p = document.createElement("p");
            p.className = "empty-message";
            p.textContent = "Пока нет модов.";
            container.appendChild(p);
        }
    }

    renderList(trendingMods, "trending-mods-list");
    renderList(popularMods, "popular-mods-list", 3);
    renderList(latestMods, "latest-mods-list", 3);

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
                        const strong = document.createElement("strong");
                        strong.textContent = "[Игра] ";
                        span.appendChild(strong);
                        span.appendChild(document.createTextNode(game.title));
                        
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