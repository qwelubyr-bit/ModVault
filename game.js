import { modsData, gamesData } from './data.js';

document.addEventListener("DOMContentLoaded", () => {
    const urlParams = new URLSearchParams(window.location.search);
    const gameId = urlParams.get('id');
    const currentGame = gamesData.find(g => g.id === gameId);
    const titleElement = document.getElementById("game-page-title");
    const modsGrid = document.getElementById("game-mods-grid");

    if (currentGame) {
        titleElement.textContent = "Моды для " + currentGame.title;
        document.title = "Моды для " + currentGame.title;

        const gameMods = modsData.filter(mod => mod.game === currentGame.title);

        if (gameMods.length === 0) {
            modsGrid.innerHTML = "<p style='color: #b5bac1; font-size: 18px;'>Для этой игры пока нет модов. Заходите позже!</p>";
        } else {
            gameMods.forEach(mod => {
                const card = document.createElement("a");
                card.className = "mod-card";
                card.href = `mod.html?id=${mod.id}`;

                const img = document.createElement("img");
                img.src = mod.images[0];
                img.alt = mod.title;

                const contentDiv = document.createElement("div");
                contentDiv.className = "mod-card__content";

                const title = document.createElement("h3");
                title.textContent = mod.title;

                const game = document.createElement("p");
                game.textContent = "Игра: " + mod.game;

                const category = document.createElement("span");
                category.className = "mod-card__category";
                category.textContent = mod.category;

                contentDiv.appendChild(title);
                contentDiv.appendChild(game);
                contentDiv.appendChild(category);
                card.appendChild(img);
                card.appendChild(contentDiv);

                modsGrid.appendChild(card);
            });
        }
    } 
});