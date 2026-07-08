// Admin Panel JavaScript
let currentSection = 'catalog';
let currentItemType = 'catalog';
let editingId = null;
let catalogs = [];
let team = [];

// Initialize admin panel
document.addEventListener('DOMContentLoaded', () => {
    checkAdminAccess();
    loadData();
    setupNavigation();
    setupFormModal();
});

// Check if admin is logged in
function checkAdminAccess() {
    if (localStorage.getItem('adminLoggedIn') !== 'true') {
        window.location.href = 'index.html';
    }
}

// Load data from mock database
function loadData() {
    catalogs = [...mockDatabase.catalogs];
    team = [...mockDatabase.team];
    renderCatalogList();
    renderTeamList();
}

// Setup navigation between sections
function setupNavigation() {
    const navItems = document.querySelectorAll('.sidebar-nav .nav-item:not(.logout)');
    
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const section = item.getAttribute('data-section');
            
            // Update active section
            document.querySelectorAll('.content-section').forEach(s => {
                s.classList.remove('active');
            });
            document.getElementById(`${section}-section`).classList.add('active');
            
            // Update active nav item
            navItems.forEach(nav => nav.classList.remove('active'));
            item.classList.add('active');
            
            // Update section title and item type
            currentSection = section;
            currentItemType = section;
            updateSectionTitle(section);
        });
    });
}

function updateSectionTitle(section) {
    const titles = {
        catalog: 'Manajemen Katalog Produk',
        team: 'Manajemen Tim',
        settings: 'Pengaturan Aplikasi'
    };
    
    document.getElementById('section-title').textContent = titles[section] || 'Admin Panel';
}

// Setup form modal
function setupFormModal() {
    const modal = document.getElementById('form-modal');
    const closeBtn = document.querySelector('.close');
    const addBtn = document.getElementById('add-item-btn');
    const cancelBtn = document.getElementById('cancel-btn');
    const form = document.getElementById('item-form');
    
    addBtn?.addEventListener('click', () => {
        editingId = null;
        document.getElementById('form-title').textContent = 
            currentItemType === 'catalog' ? 'Tambah Produk' : 'Tambah Anggota Tim';
        showFormFields();
        resetForm();
        modal.classList.remove('hidden');
    });
    
    closeBtn?.addEventListener('click', () => {
        modal.classList.add('hidden');
    });
    
    cancelBtn?.addEventListener('click', () => {
        modal.classList.add('hidden');
    });
    
    form?.addEventListener('submit', (e) => {
        e.preventDefault();
        saveItem();
    });
}

function showFormFields() {
    const ageGroup = document.getElementById('age-group');
    const roleGroup = document.getElementById('role-group');
    const priceGroup = document.getElementById('price-group');
    
    if (currentItemType === 'team') {
        ageGroup.style.display = 'block';
        roleGroup.style.display = 'block';
        priceGroup.style.display = 'none';
    } else {
        ageGroup.style.display = 'none';
        roleGroup.style.display = 'none';
        priceGroup.style.display = 'block';
    }
}

function resetForm() {
    document.getElementById('item-form').reset();
    document.getElementById('item-name').value = '';
    document.getElementById('item-description').value = '';
    document.getElementById('item-image').value = '';
    document.getElementById('item-age').value = '';
    document.getElementById('item-role').value = '';
    document.getElementById('item-price').value = '';
}

function saveItem() {
    const name = document.getElementById('item-name').value;
    const description = document.getElementById('item-description').value;
    const image = document.getElementById('item-image').value || 'https://via.placeholder.com/300';
    
    if (!name || !description) {
        alert('Nama dan deskripsi harus diisi!');
        return;
    }
    
    if (currentItemType === 'catalog') {
        const price = document.getElementById('item-price').value || 'Custom';
        
        if (editingId) {
            const index = catalogs.findIndex(c => c.id === editingId);
            if (index !== -1) {
                catalogs[index] = { id: editingId, name, description, image, price };
            }
        } else {
            const newId = Math.max(...catalogs.map(c => c.id), 0) + 1;
            catalogs.push({ id: newId, name, description, image, price });
        }
        renderCatalogList();
    } else if (currentItemType === 'team') {
        const age = parseInt(document.getElementById('item-age').value) || 0;
        const role = document.getElementById('item-role').value;
        
        if (!role) {
            alert('Posisi harus diisi!');
            return;
        }
        
        if (editingId) {
            const index = team.findIndex(t => t.id === editingId);
            if (index !== -1) {
                team[index] = { id: editingId, name, age, role, image };
            }
        } else {
            const newId = Math.max(...team.map(t => t.id), 0) + 1;
            team.push({ id: newId, name, age, role, image });
        }
        renderTeamList();
    }
    
    // Update mock database and localStorage
    mockDatabase.catalogs = catalogs;
    mockDatabase.team = team;
    localStorage.setItem('mockDatabase', JSON.stringify(mockDatabase));
    
    document.getElementById('form-modal').classList.add('hidden');
    alert('Item berhasil disimpan!');
}

// Render catalog list
function renderCatalogList() {
    const list = document.getElementById('catalog-list');
    list.innerHTML = '';
    
    if (catalogs.length === 0) {
        list.innerHTML = '<p style="text-align: center; color: rgba(255,255,255,0.5);">Belum ada produk. Klik "Tambah" untuk menambahkan.</p>';
        return;
    }
    
    catalogs.forEach(catalog => {
        const card = document.createElement('div');
        card.className = 'item-card';
        card.innerHTML = `
            <div class="item-info">
                <h3>${catalog.name}</h3>
                <p>${catalog.description}</p>
                <p style="margin-top: 0.5rem; color: #ff0033;"><strong>Harga: ${catalog.price}</strong></p>
            </div>
            <div class="item-actions">
                <button class="btn btn-primary btn-sm" onclick="editItem('catalog', ${catalog.id})">Edit</button>
                <button class="btn btn-danger btn-sm" onclick="deleteItem('catalog', ${catalog.id})">Hapus</button>
            </div>
        `;
        list.appendChild(card);
    });
}

// Render team list
function renderTeamList() {
    const list = document.getElementById('team-list');
    list.innerHTML = '';
    
    if (team.length === 0) {
        list.innerHTML = '<p style="text-align: center; color: rgba(255,255,255,0.5);">Belum ada anggota tim. Klik "Tambah" untuk menambahkan.</p>';
        return;
    }
    
    team.forEach(member => {
        const card = document.createElement('div');
        card.className = 'item-card';
        card.innerHTML = `
            <div class="item-info">
                <h3>${member.name}</h3>
                <p>Umur: ${member.age}</p>
                <p>Posisi: ${member.role}</p>
            </div>
            <div class="item-actions">
                <button class="btn btn-primary btn-sm" onclick="editItem('team', ${member.id})">Edit</button>
                <button class="btn btn-danger btn-sm" onclick="deleteItem('team', ${member.id})">Hapus</button>
            </div>
        `;
        list.appendChild(card);
    });
}

function editItem(type, id) {
    editingId = id;
    const modal = document.getElementById('form-modal');
    
    if (type === 'catalog') {
        const item = catalogs.find(c => c.id === id);
        if (item) {
            document.getElementById('form-title').textContent = 'Edit Produk';
            document.getElementById('item-name').value = item.name;
            document.getElementById('item-description').value = item.description;
            document.getElementById('item-image').value = item.image;
            document.getElementById('item-price').value = item.price;
        }
    } else if (type === 'team') {
        const item = team.find(t => t.id === id);
        if (item) {
            document.getElementById('form-title').textContent = 'Edit Anggota Tim';
            document.getElementById('item-name').value = item.name;
            document.getElementById('item-description').value = `Umur: ${item.age}, Posisi: ${item.role}`;
            document.getElementById('item-image').value = item.image;
            document.getElementById('item-age').value = item.age;
            document.getElementById('item-role').value = item.role;
        }
    }
    
    showFormFields();
    modal.classList.remove('hidden');
}

function deleteItem(type, id) {
    if (confirm('Apakah Anda yakin ingin menghapus item ini?')) {
        if (type === 'catalog') {
            catalogs = catalogs.filter(c => c.id !== id);
            renderCatalogList();
        } else if (type === 'team') {
            team = team.filter(t => t.id !== id);
            renderTeamList();
        }
        
        mockDatabase.catalogs = catalogs;
        mockDatabase.team = team;
        localStorage.setItem('mockDatabase', JSON.stringify(mockDatabase));
    }
}

// Change password
document.addEventListener('DOMContentLoaded', () => {
    const changePasswordBtn = document.getElementById('change-password-btn');
    changePasswordBtn?.addEventListener('click', () => {
        const newPassword = document.getElementById('admin-password').value;
        if (newPassword) {
            alert('Password berhasil diubah! (Demo only)');
            document.getElementById('admin-password').value = '';
        }
    });
});