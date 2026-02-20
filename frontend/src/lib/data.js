export const CATEGORIES = ["Supercar", "Grand Tourer", "SUV", "Limousine", "Classic"];

const LUXURY_OPTIONS = {
    exterior: [
        { name: "Obsidian Black", price: 0, hex: "#000000" },
        { name: "Arctic White", price: 0, hex: "#FFFFFF" },
        { name: "Midnight Blue", price: 5000, hex: "#191970" },
        { name: "British Racing Green", price: 8000, hex: "#004225" },
        { name: "Liquid Silver", price: 12000, hex: "#C0C0C0" },
        { name: "Matte Charcoal", price: 15000, hex: "#36454F" },
        { name: "Rosso Corsa", price: 20000, hex: "#CC0000" },
        { name: "Gold Dust", price: 50000, hex: "#FFD700" },
    ],
    interior: [
        { name: "Ebony Leather", price: 0, hex: "#000000" },
        { name: "Ivory Leather", price: 0, hex: "#FFFFF0" },
        { name: "Tan Hide", price: 3000, hex: "#D2B48C" },
        { name: "Oxblood Red", price: 5000, hex: "#800000" },
        { name: "Carbon & Alcantara", price: 12000, hex: "#333333" },
    ],
    accessories: [
        { name: "Carbon Fiber Aerokit", price: 45000 },
        { name: "Titanium Exhaust System", price: 18000 },
        { name: "Ceramic Composite Brakes", price: 22000 },
        { name: "Bespoke Audio System", price: 12000 },
        { name: "Starlight Headliner", price: 15000 },
        { name: "Armored Protection (B6)", price: 150000 },
        { name: "Champagne Refrigerator", price: 8000 },
        { name: "Track Telemetry Package", price: 5000 },
    ]
};

const mapOptionsToCar = (car) => {
    // Filter options based on category realistically
    let accessories = [...LUXURY_OPTIONS.accessories];
    if (car.category === "Limousine" || car.category === "SUV") {
        accessories = accessories.filter(a => !["Track Telemetry Package", "Carbon Fiber Aerokit"].includes(a.name));
    } else if (car.category === "Supercar") {
        accessories = accessories.filter(a => !["Champagne Refrigerator", "Armored Protection (B6)", "Starlight Headliner"].includes(a.name));
    }

    return {
        ...car,
        options: {
            exterior: LUXURY_OPTIONS.exterior,
            interior: LUXURY_OPTIONS.interior,
            accessories: accessories
        }
    };
};

export const MOCK_PRODUCTS = [
    {
        id: 1,
        name: "Rolls-Royce Phantom",
        category: "Limousine",
        price: 460000,
        rating: 5.0,
        image: "https://4kwallpapers.com/images/walls/thumbs_3t/21146.jpg",
        inStock: true,
        isNew: true,
        year: 2025,
        specs: "V12 • 563 HP"
    },
    {
        id: 2,
        name: "Bentley Continental GT",
        category: "Grand Tourer",
        price: 345000,
        rating: 4.9,
        image: "https://4kwallpapers.com/images/walls/thumbs_3t/17318.jpg",
        inStock: true,
        isNew: true,
        year: 2024,
        specs: "W12 • 650 HP"
    },
    {
        id: 3,
        name: "Lamborghini Aventador SVJ",
        category: "Supercar",
        price: 890000,
        rating: 5.0,
        image: "https://4kwallpapers.com/images/walls/thumbs_3t/5632.jpg",
        inStock: false,
        isNew: true,
        year: 2024,
        specs: "V12 • 759 HP"
    },
    {
        id: 4,
        name: "Ferrari LaFerrari",
        category: "Supercar",
        price: 3500000,
        rating: 5.0,
        image: "https://images.unsplash.com/photo-1592198084033-aade902d1aae?q=80&w=2670&auto=format&fit=crop",
        inStock: true,
        isNew: false,
        year: 2018,
        specs: "V12 Hybrid • 950 HP"
    },
    {
        id: 5,
        name: "Porsche 911 GT3 RS",
        category: "Supercar",
        price: 315000,
        rating: 5.0,
        image: "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?q=80&w=2670&auto=format&fit=crop",
        inStock: true,
        isNew: true,
        year: 2024,
        specs: "Flat-6 • 518 HP"
    },
    {
        id: 6,
        name: "Mercedes-Maybach S680",
        category: "Limousine",
        price: 330000,
        rating: 4.8,
        image: "https://images7.alphacoders.com/136/thumb-1920-1365850.jpeg",
        inStock: true,
        isNew: true,
        year: 2024,
        specs: "V12 • 621 HP"
    },
    {
        id: 7,
        name: "Aston Martin DBS",
        category: "Grand Tourer",
        price: 330000,
        rating: 4.8,
        image: "https://4kwallpapers.com/images/walls/thumbs_3t/10165.jpeg",
        inStock: true,
        isNew: true,
        year: 2023,
        specs: "V12 • 715 HP"
    },
    {
        id: 8,
        name: "Range Rover Autobiography",
        category: "SUV",
        price: 245000,
        rating: 4.7,
        image: "https://4kwallpapers.com/images/walls/thumbs_3t/6850.jpg",
        inStock: true,
        isNew: true,
        year: 2024,
        specs: "V8 • 523 HP"
    },
    {
        id: 9,
        name: "Bugatti Chiron Super Sport",
        category: "Supercar",
        price: 3800000,
        rating: 5.0,
        image: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?q=80&w=2574&auto=format&fit=crop",
        inStock: false,
        isNew: true,
        year: 2024,
        specs: "W16 • 1578 HP"
    },
    {
        id: 10,
        name: "Koenigsegg Jesko",
        category: "Supercar",
        price: 3000000,
        rating: 5.0,
        image: "https://4kwallpapers.com/images/walls/thumbs_3t/25475.jpg",
        inStock: true,
        isNew: true,
        year: 2025,
        specs: "V8 Twin Turbo • 1600 HP"
    },
    {
        id: 11,
        name: "McLaren 720S Spider",
        category: "Supercar",
        price: 325000,
        rating: 4.9,
        image: "https://4kwallpapers.com/images/walls/thumbs_3t/17811.jpg",
        inStock: true,
        isNew: false,
        year: 2023,
        specs: "V8 • 710 HP"
    },
    {
        id: 12,
        name: "Pagani Huayra Roadster",
        category: "Supercar",
        price: 3400000,
        rating: 5.0,
        image: "https://4kwallpapers.com/images/walls/thumbs_3t/24515.jpg",
        inStock: true,
        isNew: true,
        year: 2024,
        specs: "V12 • 791 HP"
    },
    {
        id: 13,
        name: "BMW M5 CS",
        category: "Grand Tourer",
        price: 142000,
        rating: 4.9,
        image: "https://4kwallpapers.com/images/walls/thumbs_3t/5507.jpg",
        inStock: true,
        isNew: true,
        year: 2024,
        specs: "V8 Twin Turbo • 627 HP"
    }
].map(mapOptionsToCar);
