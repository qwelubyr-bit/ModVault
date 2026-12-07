import { modsData, gamesData } from './data.js';

document.addEventListener("DOMContentLoaded", function() {
    const urlParams = new URLSearchParams(window.location.search);
    const gameId = urlParams.get('id');
    const currentGame = gamesData.find(g => g.id === gameId);

    if (!currentGame) {
        document.getElementById("game-page-title").textContent = "Игра не найдена";
        return;
    }

    // 1. Заполняем шапку
    document.title = "Моды для " + currentGame.title;
    document.getElementById("breadcrumb-title").textContent = currentGame.title.toUpperCase();
    document.getElementById("game-page-title").textContent = currentGame.title;
    document.getElementById("game-desc").textContent = "POST-APOCALYPTIC ROLE-PLAYING GAME"; 
    
    // Устанавливаем фоновые картинки
    document.getElementById("hero-bg-img").style.backgroundImage = `url('../${currentGame.bgImage}')`;
    
    // УСТАНАВЛИВАЕМ ФОН ДЛЯ БЛОКА ОПИСАНИЯ
    if(currentGame.descBg) {
    document.querySelector(".game-hero-right").style.backgroundImage = `url('../${currentGame.descBg}')`;
}

    let gameMods = modsData.filter(mod => mod.game === currentGame.title);
    document.getElementById("game-mod-count").textContent = gameMods.length.toString().padStart(3, '0');

    if (gameMods.length === 0) {
        document.getElementById("mods-list-container").innerHTML = "<p style='padding: 20px; color: #7885a2;'>NO MODS FOUND</p>";
        return;
    }

    let activeModIndex = 0;
    const modsContainer = document.getElementById("mods-list-container");
    const modImage = document.getElementById("mod-display-image");
    const modDesc = document.getElementById("mod-display-desc");
    const modAuthor = document.getElementById("mod-display-author");
    const pageCurrent = document.getElementById("current-page-num");
    const pageTotal = document.getElementById("total-pages-num");
    const goToModBtn = document.getElementById("go-to-mod-btn"); 


    function updateModDetails(index) {
        const mod = gameMods[index];
        
        modImage.src = `../${mod.images[0]}`;
        modDesc.textContent = mod.description;
        modAuthor.textContent = mod.author;
        pageCurrent.textContent = index + 1;
        pageTotal.textContent = gameMods.length;

        goToModBtn.href = `mod.html?id=${mod.id}`;

        const items = document.querySelectorAll('.mod-list-item');
        items.forEach((item, i) => {
            if (i === index) {
                item.classList.add('active');
                item.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
            } else {
                item.classList.remove('active');
            }
        });
    }

    gameMods.forEach((mod, index) => {
        const item = document.createElement("div");
        item.className = `mod-list-item ${index === 0 ? 'active' : ''}`;
        item.innerHTML = `
            <span class="mod-list-title">${mod.title}</span>
            <span class="mod-list-status">${mod.isTrending ? 'POPULAR' : 'TRENDING'}</span>
        `;
        
        item.addEventListener("click", () => {
            activeModIndex = index;
            updateModDetails(activeModIndex);
        });

        modsContainer.appendChild(item);
    });

    updateModDetails(0);

    document.getElementById("mod-nav-up").addEventListener("click", () => {
        if (activeModIndex > 0) {
            activeModIndex--;
            updateModDetails(activeModIndex);
        }
    });

    document.getElementById("mod-nav-down").addEventListener("click", () => {
        if (activeModIndex < gameMods.length - 1) {
            activeModIndex++;
            updateModDetails(activeModIndex);
        }
    });

    const searchInput = document.querySelector("#search-input");
    const suggestionsBox = document.querySelector("#search-suggestions");

    if (searchInput && suggestionsBox) {
        searchInput.addEventListener("input", function(e) {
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
                        item.innerHTML = `<img src="../${game.image}" alt=""><span><strong>[Игра]</strong> ${game.title}</span>`;
                        item.addEventListener("click", () => window.location.href = "game.html?id=" + game.id);
                        suggestionsBox.appendChild(item);
                    });

                    matchingMods.forEach(mod => {
                        const item = document.createElement("div");
                        item.className = "suggestion-item";
                        item.innerHTML = `<img src="../${mod.images[0]}" alt=""><span>[Мод] ${mod.title}</span>`;
                        item.addEventListener("click", () => window.location.href = "mod.html?id=" + mod.id);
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