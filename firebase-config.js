// Firebase Configuration
// Replace with your Firebase credentials
const firebaseConfig = {
    apiKey: "AIzaSyDemoKey123456",
    authDomain: "3g-digital-solution.firebaseapp.com",
    projectId: "3g-digital-solution",
    storageBucket: "3g-digital-solution.appspot.com",
    messagingSenderId: "123456789",
    appId: "1:123456789:web:abcdef123456"
};

// Initialize Firebase (uncomment when ready to deploy)
// import { initializeApp } from "https://www.gstatic.com/firebasejs/10.0.0/firebase-app.js";
// import { getFirestore } from "https://www.gstatic.com/firebasejs/10.0.0/firebase-firestore.js";
// import { getStorage } from "https://www.gstatic.com/firebasejs/10.0.0/firebase-storage.js";

// const app = initializeApp(firebaseConfig);
// const db = getFirestore(app);
// const storage = getStorage(app);

// Mock database for development
const mockDatabase = {
    catalogs: [
        {
            id: 1,
            name: 'Cloud Solutions',
            description: 'Solusi cloud computing terpadu dengan teknologi hologram masa depan',
            image: 'https://via.placeholder.com/400x300?text=Cloud+Solutions',
            price: 'Custom'
        },
        {
            id: 2,
            name: 'AI Integration',
            description: 'Integrasi AI dan machine learning untuk optimalisasi bisnis',
            image: 'https://via.placeholder.com/400x300?text=AI+Integration',
            price: 'Custom'
        },
        {
            id: 3,
            name: 'Data Analytics',
            description: 'Platform analitik data real-time dengan dashboard hologram',
            image: 'https://via.placeholder.com/400x300?text=Data+Analytics',
            price: 'Custom'
        }
    ],
    team: [
        {
            id: 1,
            name: 'Budi Santoso',
            age: 32,
            role: 'CEO & Founder',
            image: 'https://via.placeholder.com/200x200?text=Budi+Santoso'
        },
        {
            id: 2,
            name: 'Siti Nurhaliza',
            age: 28,
            role: 'Head of Technology',
            image: 'https://via.placeholder.com/200x200?text=Siti+Nurhaliza'
        },
        {
            id: 3,
            name: 'Ahmad Wijaya',
            age: 35,
            role: 'Chief Financial Officer',
            image: 'https://via.placeholder.com/200x200?text=Ahmad+Wijaya'
        },
        {
            id: 4,
            name: 'Dewi Lestari',
            age: 26,
            role: 'Senior Developer',
            image: 'https://via.placeholder.com/200x200?text=Dewi+Lestari'
        }
    ]
};

// Admin credentials (hash for security)
const ADMIN_PASSWORD_HASH = 'admin123'; // In production, use proper authentication