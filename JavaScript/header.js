import { userData } from './data.js';

document.addEventListener("DOMContentLoaded", () => {
    const nickname = localStorage.getItem("checkpoint_nickname") || userData.nickname;
    let avatar = localStorage.getItem("checkpoint_avatar");

    const isRoot = window.location.pathname.endsWith('index.html') || window.location.pathname === '/' || !window.location.pathname.includes('/Pages/');

    if (!avatar) {
        avatar = isRoot ? userData.avatar : "../" + userData.avatar;
    }

    const headerNickname = document.getElementById("header-nickname");
    const headerAvatar = document.getElementById("header-avatar");
    const burgerBtn = document.getElementById("burger-btn");
    const dropdown = document.getElementById("header-dropdown");

    if (headerNickname) headerNickname.textContent = nickname;
    if (headerAvatar) {
        headerAvatar.src = avatar;
        headerAvatar.onerror = function() {
            this.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' fill='%23141b2a'/%3E%3Ctext x='50' y='55' font-family='monospace' font-size='20' fill='%237885a2' text-anchor='middle'%3ENO IMG%3C/text%3E%3C/svg%3E";
        };
    }
    if (burgerBtn && dropdown) {
        burgerBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            dropdown.classList.toggle("active");
        });

        document.addEventListener("click", (e) => {
            if (!dropdown.contains(e.target) && !burgerBtn.contains(e.target)) {
                dropdown.classList.remove("active");
            }
        });
    }
});