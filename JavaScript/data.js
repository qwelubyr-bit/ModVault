export const gamesData = [
    {
        id: "fallout4",
        title: "Fallout 4",
        image: "Assets/images/fallout.jpg", 
        bgImage: "Assets/images/bg-fallout.jpg", 
        descBg: "Assets/images/desc-bg-fallout4.jpg", // НОВАЯ КАРТИНКА ДЛЯ ФОНА ОПИСАНИЯ
        description: "Выживание в постъядерном Бостоне."
    },
    {
        id: "skyrim",
        title: "Skyrim",
        image: "Assets/images/skyrim.jpg",
        bgImage: "Assets/images/bg-skyrim.jpg", 
        descBg: "Assets/images/desc-bg-skyrim.jpg", // НОВАЯ
        description: "Приключения Довакина в землях Скайрима."
    },
    {
        id: "starfield",
        title: "Starfield",
        image: "Assets/images/starfield.jpg",
        bgImage: "Assets/images/bg-starfield.jpg", 
        descBg: "Assets/images/desc-bg-starfield.jpg", // НОВАЯ
        description: "Космическая одиссея от Bethesda."
    }
];

export const modsData = [
    {
        id: "fallout-dream",
        title: "Сборка Fallout: Dream",
        game: "Fallout 4",
        category: "Сборка",
        images: [
            "Assets/images/fallout-dream.jpg",
            "Assets/images/fallout-dream1.jpg",
            "Assets/images/fallout-dream2.jpg"
        ],
        description: "Большая сборка, преображающая каждый аспект ванильной игры. Широкая модульность.",
        author: "iDeadSea",
        downloadLink: "https://gamer-mods.ru/load/fallout_4/gotovye_sborki_modov/sborka_fallout_dream_fo4_horizon_ss2/305-1-0-19086",
        downloads: 125000,       
        isTrending: true,        
        dateAdded: "2023-10-15"  
    },
    {
        id: "skyrim-bruma",
        title: "За пределами Скайрима — Брума",
        game: "Skyrim",
        category: "Квесты",
        images: [
            "Assets/images/skyrim-bruma.jpg",
            "Assets/images/skyrim-bruma1.jpg",
            "Assets/images/skyrim-bruma2.jpg"
        ],
        description: "Один из самых известных и масштабных модов. Это не просто набор квестов, а целое новое приключение.",
        author: "Beyond Skyrim Team",
        downloadLink:"https://www.nexusmods.com/skyrimspecialedition/mods/36898",
        downloads: 45000,
        isTrending: false,
        dateAdded: "2023-09-20"
    },
    {
        id: "starfield-orbital",
        title: "Orbital Defense - Capital Ships",
        game: "Starfield",
        category: "Корабли",
        images: [
            "Assets/images/starfield-orbital.jpg",
            "Assets/images/starfield-orbital1.jpg",
            "Assets/images/starfield-orbital2.jpg"
        ],
        description: "Добавляет уникальные крейсеры и флагманы на орбиты стратегически важных планет и станций.",
        author: "k©קaso√®",
        downloadLink:"https://www.nexusmods.com/starfield/mods/17343",
        downloads: 8500,
        isTrending: true,
        dateAdded: "2023-11-01"
    },
    {
        id: "skyrim-202x",
        title: "202X Parallax",
        game: "Skyrim",
        category: "Графика",
        images: [
            "Assets/images/skyrim-202x.jpg",
            "Assets/images/skyrim-202x1.jpg",
            "Assets/images/skyrim-202x2.jpg"
        ],
        description: "Текстуры высокого разрешения с поддержкой параллакса для максимальной детализации.",
        author: "Mod Author",
        downloadLink:"https://www.nexusmods.com/skyrimspecialedition/mods/2347",
        downloads: 32000,
        isTrending: false,
        dateAdded: "2023-11-05"
    },
    {
        id: "fallout-m4",
        title: "Винтовка M4",
        game: "Fallout 4",
        category: "Оружие",
        images: [
            "Assets/images/fallout-m4.jpg",
            "Assets/images/fallout-m41.jpg",
            "Assets/images/fallout-m42.jpg"
        ],
        description: "Добавляет в игру детализированную модель винтовки M4 с возможностью кастомизации.",
        author: "Expansive",
        downloadLink:"https://www.nexusmods.com/fallout4/mods/87264?tab=description",
        downloads: 67000,
        isTrending: true,
        dateAdded: "2023-10-28"
    },
];

export const userData = {
    nickname: "USER_001",
    role: "MEMBER",
    avatar: "Assets/images/avatar-placeholder.jpg", 
    description: "Любитель модов и выживания в пустошах.",
    favoritesCount: 12,
    downloadsCount: 48,
    favorites: ["fallout-dream", "skyrim-bruma"], 
    inventory: [] 
};