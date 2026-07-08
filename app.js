// Global variables
let currentCatalogIndex = 0;
let catalogs = [];
let team = [];
let isLoggedIn = false;

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    loadCatalogs();
    loadTeam();
    initializeCarousel();
    setupScrollAnimations();
    setupMobileMenu();
    setupAuthModal();
});

// Load catalogs from mock database
function loadCatalogs() {
    catalogs = mockDatabase.catalogs;
    renderCatalogs();
}

// Load team from mock database
function loadTeam() {
    team = mockDatabase.team;
    renderTeam();
}

// Render catalogs in carousel
function renderCatalogs() {
    const track = document.querySelector('.catalog-track');
    const indicators = document.querySelector('.carousel-indicators');
    
    track.innerHTML = '';
    indicators.innerHTML = '';
    
    catalogs.forEach((catalog, index) => {
        const item = document.createElement('div');
        item.className = `catalog-item ${index === 0 ? 'active' : ''}`;
        item.innerHTML = `
            <div class="catalog-item-image">
                <img src="${catalog.image}" alt="${catalog.name}" />
            </div>
            <h3>${catalog.name}</h3>
            <p>${catalog.description}</p>
            <p style="color: #ff0033; margin-top: 1rem; font-weight: bold;">Harga: ${catalog.price}</p>
        `;
        track.appendChild(item);
        
        const indicator = document.createElement('div');
        indicator.className = `indicator ${index === 0 ? 'active' : ''}`;
        indicator.onclick = () => goToSlide(index);
        indicators.appendChild(indicator);
    });
}

// Render team
function renderTeam() {
    const teamGrid = document.querySelector('.team-grid');
    teamGrid.innerHTML = '';
    
    team.forEach(member => {
        const card = document.createElement('div');
        card.className = 'team-card fade-in-up';
        card.innerHTML = `
            <div class="team-card-image">
                <img src="${member.image}" alt="${member.name}" />
                <div class="team-card-hologram"></div>
            </div>
            <div class="team-card-info">
                <h3>${member.name}</h3>
                <p>Umur: ${member.age}</p>
                <p>Posisi: ${member.role}</p>
            </div>
        `;
        teamGrid.appendChild(card);
    });
}

// Initialize carousel
function initializeCarousel() {
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    
    if (prevBtn) prevBtn.addEventListener('click', () => previousSlide());
    if (nextBtn) nextBtn.addEventListener('click', () => nextSlide());
}

// Carousel functions
function nextSlide() {
    currentCatalogIndex = (currentCatalogIndex + 1) % catalogs.length;
    updateCarousel();
}

function previousSlide() {
    currentCatalogIndex = (currentCatalogIndex - 1 + catalogs.length) % catalogs.length;
    updateCarousel();
}

function goToSlide(index) {
    currentCatalogIndex = index;
    updateCarousel();
}

function updateCarousel() {
    const items = document.querySelectorAll('.catalog-item');
    const indicators = document.querySelectorAll('.indicator');
    
    items.forEach((item, index) => {
        item.classList.remove('active');
        if (index === currentCatalogIndex) {
            item.classList.add('active');
        }
    });
    
    indicators.forEach((indicator, index) => {
        indicator.classList.remove('active');
        if (index === currentCatalogIndex) {
            indicator.classList.add('active');
        }
    });
}

// Scroll animations
function setupScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    
    // Observe all cards
    document.querySelectorAll('.why-us-card, .catalog-item, .team-card').forEach(card => {
        observer.observe(card);
    });
}

// Mobile menu
function setupMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
    }
}

// Auth modal
function setupAuthModal() {
    const authModal = document.getElementById('auth-modal');
    const adminBtn = document.querySelector('.admin-btn');
    const closeBtn = document.querySelector('.close');
    const loginBtn = document.getElementById('login-btn');
    const passwordInput = document.getElementById('admin-password');
    
    if (adminBtn) {
        adminBtn.addEventListener('click', (e) => {
            e.preventDefault();
            authModal.classList.remove('hidden');
        });
    }
    
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            authModal.classList.add('hidden');
        });
    }
    
    if (loginBtn) {
        loginBtn.addEventListener('click', () => {
            const password = passwordInput.value;
            if (password === ADMIN_PASSWORD_HASH) {
                isLoggedIn = true;
                localStorage.setItem('adminLoggedIn', 'true');
                authModal.classList.add('hidden');
                window.location.href = 'admin.html';
            } else {
                alert('Password salah!');
            }
        });
    }
    
    // Check if already logged in
    if (localStorage.getItem('adminLoggedIn') === 'true') {
        isLoggedIn = true;
    }
}

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// CTA Button
document.getElementById('cta-button')?.addEventListener('click', () => {
    document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
});