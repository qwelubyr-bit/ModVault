import { userData, modsData } from './data.js';

document.addEventListener("DOMContentLoaded", function() {
    
    const savedNickname = localStorage.getItem("checkpoint_nickname") || userData.nickname;
    const savedAvatar = localStorage.getItem("checkpoint_avatar") || "../" + userData.avatar;

    let favorites = JSON.parse(localStorage.getItem("checkpoint_favorites"));
    if (favorites === null) {
        favorites = ["fallout-dream", "skyrim-bruma"];
        localStorage.setItem("checkpoint_favorites", JSON.stringify(favorites));
    }

    document.getElementById("user-nickname").textContent = savedNickname;
    document.getElementById("user-role").textContent = userData.role;
    
    const avatarImg = document.getElementById("user-avatar");
    if (avatarImg) {
        avatarImg.src = savedAvatar;
        avatarImg.onerror = function() {
            this.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' fill='%23141b2a'/%3E%3Ctext x='50' y='55' font-family='monospace' font-size='20' fill='%237885a2' text-anchor='middle'%3ENO IMG%3C/text%3E%3C/svg%3E";
        };
    }

    document.getElementById("stat-favorites").textContent = favorites.length;

    const gridContainer = document.getElementById("inventory-grid");
    const gridSize = 8;
    const totalCells = gridSize * gridSize;

    for (let i = 0; i < totalCells; i++) {
        const cell = document.createElement("div");
        cell.className = "grid-cell";
        gridContainer.appendChild(cell);
    }

    function getModSize(downloads) {
        if (downloads < 10000) return 1;      
        if (downloads < 50000) return 2;      
        if (downloads < 100000) return 3;     
        return 4;                             
    }

    let inventoryItems = []; 

    function findFreeSpace(width, height, excludeId = null) {
        let tempOccupancy = Array(gridSize).fill(null).map(() => Array(gridSize).fill(false));
        
        inventoryItems.forEach(item => {
            if (item.id === excludeId) return;
            for (let dy = 0; dy < item.height; dy++) {
                for (let dx = 0; dx < item.width; dx++) {
                    if (item.y + dy < gridSize && item.x + dx < gridSize) {
                        tempOccupancy[item.y + dy][item.x + dx] = true;
                    }
                }
            }
        });

        for (let y = 0; y <= gridSize - height; y++) {
            for (let x = 0; x <= gridSize - width; x++) {
                let canPlace = true;
                for (let dy = 0; dy < height; dy++) {
                    for (let dx = 0; dx < width; dx++) {
                        if (tempOccupancy[y + dy][x + dx]) {
                            canPlace = false;
                            break;
                        }
                    }
                    if (!canPlace) break;
                }
                if (canPlace) return { x, y };
            }
        }
        return null; 
    }

    favorites.forEach(modId => {
        const mod = modsData.find(m => m.id === modId);
        if (!mod) return;
        
        const size = getModSize(mod.downloads); 
        const pos = findFreeSpace(size, size);
        
        if (pos) {
            inventoryItems.push({
                id: mod.id,
                title: mod.title,
                image: mod.images[0],
                x: pos.x,
                y: pos.y,
                width: size,
                height: size,
                rotated: false
            });
        }
    });

    function renderInventory() {
        const existingItems = gridContainer.querySelectorAll('.inventory-item');
        existingItems.forEach(item => item.remove());

        inventoryItems.forEach(itemData => {
            const item = document.createElement("div");
            item.className = "inventory-item";
            item.id = `item-${itemData.id}`;
            
            item.style.gridColumn = `${itemData.x + 1} / span ${itemData.width}`;
            item.style.gridRow = `${itemData.y + 1} / span ${itemData.height}`;

            item.innerHTML = `
                <div class="item-image" style="background-image: url('../${itemData.image}')"></div>
                <div class="item-overlay"></div>
                <div class="item-info">
                    <span class="item-title">${itemData.title}</span>
                    <span class="item-size">${itemData.width}x${itemData.height} (R)</span>
                </div>
            `;

            let isDragging = false;
            let startX, startY, initialX, initialY, cellWidth, cellHeight;

            item.addEventListener("pointerdown", (e) => {
                if (e.button !== 0) return; 
                e.preventDefault();
                
                isDragging = true;
                item.classList.add("dragging");
                item.setPointerCapture(e.pointerId);

                const gridRect = gridContainer.getBoundingClientRect();
                cellWidth = gridRect.width / gridSize;
                cellHeight = gridRect.height / gridSize;

                startX = e.clientX;
                startY = e.clientY;
                initialX = itemData.x;
                initialY = itemData.y;
            });

            item.addEventListener("pointermove", (e) => {
                if (!isDragging) return;

                const deltaX = e.clientX - startX;
                const deltaY = e.clientY - startY;
                
                const gridDeltaX = Math.round(deltaX / cellWidth);
                const gridDeltaY = Math.round(deltaY / cellHeight);

                let newX = initialX + gridDeltaX;
                let newY = initialY + gridDeltaY;

                newX = Math.max(0, Math.min(newX, gridSize - itemData.width));
                newY = Math.max(0, Math.min(newY, gridSize - itemData.height));

                if (newX !== itemData.x || newY !== itemData.y) {
                    const oldX = itemData.x;
                    const oldY = itemData.y;
                    
                    itemData.x = newX;
                    itemData.y = newY;

                    item.style.gridColumn = `${newX + 1} / span ${itemData.width}`;
                    item.style.gridRow = `${newY + 1} / span ${itemData.height}`;

                    if (!isValidPosition(itemData)) {
                        itemData.x = oldX;
                        itemData.y = oldY;
                        item.style.gridColumn = `${oldX + 1} / span ${itemData.width}`;
                        item.style.gridRow = `${oldY + 1} / span ${itemData.height}`;
                    }
                }
            });

            item.addEventListener("pointerup", (e) => {
                if (!isDragging) return;
                isDragging = false;
                item.classList.remove("dragging");
                item.releasePointerCapture(e.pointerId);
            });

            item.addEventListener("pointercancel", () => {
                isDragging = false;
                item.classList.remove("dragging");
                item.style.gridColumn = `${itemData.x + 1} / span ${itemData.width}`;
                item.style.gridRow = `${itemData.y + 1} / span ${itemData.height}`;
            });

            item.addEventListener("contextmenu", (e) => {
                e.preventDefault(); 
                
                const oldWidth = itemData.width;
                const oldHeight = itemData.height;
                
                itemData.width = oldHeight;
                itemData.height = oldWidth;
                itemData.rotated = !itemData.rotated;

                if (isValidPosition(itemData) && (itemData.x + itemData.width <= gridSize) && (itemData.y + itemData.height <= gridSize)) {
                    item.style.gridColumn = `${itemData.x + 1} / span ${itemData.width}`;
                    item.style.gridRow = `${itemData.y + 1} / span ${itemData.height}`;
                    item.querySelector(".item-size").textContent = `${itemData.width}x${itemData.height} (R)`;
                } else {
                    itemData.width = oldWidth;
                    itemData.height = oldHeight;
                    itemData.rotated = !itemData.rotated;
                    
                    item.classList.add("shake");
                    setTimeout(() => item.classList.remove("shake"), 300);
                }
            });

            gridContainer.appendChild(item);
        });
    }

    function isValidPosition(currentItem) {
        for (let otherItem of inventoryItems) {
            if (otherItem.id === currentItem.id) continue; 

            const overlap = !(
                currentItem.x + currentItem.width <= otherItem.x ||
                currentItem.x >= otherItem.x + otherItem.width ||
                currentItem.y + currentItem.height <= otherItem.y ||
                currentItem.y >= otherItem.y + otherItem.height
            );

            if (overlap) return false;
        }
        return true;
    }

    renderInventory(); 

    const modalOverlay = document.getElementById("modal-overlay");
    const modalClose = document.getElementById("modal-close");
    const modalBody = document.getElementById("modal-body");

    function openModal(contentHTML) {
        modalBody.innerHTML = contentHTML;
        modalOverlay.classList.add("active");
    }

    function closeModal() {
        modalOverlay.classList.remove("active");
        setTimeout(() => { modalBody.innerHTML = ""; }, 300); 
    }

    modalClose.addEventListener("click", closeModal);
    modalOverlay.addEventListener("click", (e) => {
        if (e.target === modalOverlay) closeModal();
    });

    document.getElementById("btn-favorites").addEventListener("click", () => {
        let html = `<h2 style="color: #fff; font-family: 'Share Tech Mono', monospace; margin-bottom: 20px;">FAVORITE MODS</h2>`;
        
        if (favorites.length === 0) {
            html += `<p style="color: #7885a2; font-family: 'Share Tech Mono', monospace;">Список избранного пуст.</p>`;
        } else {
            html += `<div class="fav-list">`;
            favorites.forEach(modId => {
                const mod = modsData.find(m => m.id === modId);
                if (mod) {
                    html += `
                        <a href="mod.html?id=${mod.id}" class="fav-item">
                            <img src="../${mod.images[0]}" class="fav-img" alt="${mod.title}">
                            <div class="fav-info">
                                <span class="fav-title">${mod.title}</span>
                                <span class="fav-game">${mod.game}</span>
                            </div>
                        </a>
                    `;
                }
            });
            html += `</div>`;
        }
        openModal(html);
    });

    document.getElementById("btn-edit").addEventListener("click", () => {
        openModal(`
            <h2 style="color: #fff; font-family: 'Share Tech Mono', monospace; margin-bottom: 20px;">EDIT PROFILE</h2>
            <form class="edit-form" id="profile-form">
                <div class="form-group">
                    <label>Nickname</label>
                    <input type="text" id="edit-nickname" class="form-input" value="${document.getElementById("user-nickname").textContent}">
                </div>
                <div class="form-group">
                    <label>Avatar (Загрузить картинку)</label>
                    <input type="file" id="edit-avatar" class="form-input" accept="image/*">
                </div>
                <button type="submit" class="save-btn">SAVE CHANGES</button>
            </form>
        `);

        document.getElementById("profile-form").addEventListener("submit", (e) => {
            e.preventDefault();

            const newNickname = document.getElementById("edit-nickname").value;
            localStorage.setItem("checkpoint_nickname", newNickname);
            document.getElementById("user-nickname").textContent = newNickname;

            const avatarFile = document.getElementById("edit-avatar").files[0];
            if (avatarFile) {
                const reader = new FileReader();
                reader.onload = function(event) {
                    const base64String = event.target.result;
                    localStorage.setItem("checkpoint_avatar", base64String);
                    document.getElementById("user-avatar").src = base64String;
                };
                reader.readAsDataURL(avatarFile); 
            }

            closeModal();
        });
    });
});