// API Dashboard JavaScript
// Autor: Claude
// Data: 2025-09-15

// Configuration
const CONFIG = {
    API_BASE_URL: 'http://localhost:3001',
    REFRESH_INTERVAL: 30000, // 30 seconds
    TOAST_DURATION: 5000 // 5 seconds
};

// Global state
let currentUser = null;
let currentPage = 1;
let currentFilters = {};
let users = [];
let todos = [];
let stats = {};

// DOM Elements
const elements = {
    // Navigation
    navButtons: document.querySelectorAll('.nav-btn'),
    sections: document.querySelectorAll('.section'),
    connectionStatus: document.getElementById('connectionStatus'),
    
    // Dashboard
    totalUsers: document.getElementById('totalUsers'),
    totalTodos: document.getElementById('totalTodos'),
    completedTodos: document.getElementById('completedTodos'),
    averageAge: document.getElementById('averageAge'),
    citiesChart: document.getElementById('citiesChart'),
    recentActivity: document.getElementById('recentActivity'),
    
    // Users
    usersTableBody: document.getElementById('usersTableBody'),
    usersPagination: document.getElementById('usersPagination'),
    addUserBtn: document.getElementById('addUserBtn'),
    refreshUsersBtn: document.getElementById('refreshUsersBtn'),
    applyFiltersBtn: document.getElementById('applyFiltersBtn'),
    
    // Filters
    cityFilter: document.getElementById('cityFilter'),
    ageMinFilter: document.getElementById('ageMinFilter'),
    ageMaxFilter: document.getElementById('ageMaxFilter'),
    sortFilter: document.getElementById('sortFilter'),
    orderFilter: document.getElementById('orderFilter'),
    
    // Todos
    todosGrid: document.getElementById('todosGrid'),
    refreshTodosBtn: document.getElementById('refreshTodosBtn'),
    
    // API Test
    methodSelect: document.getElementById('methodSelect'),
    urlInput: document.getElementById('urlInput'),
    requestBody: document.getElementById('requestBody'),
    bodySection: document.getElementById('bodySection'),
    sendRequestBtn: document.getElementById('sendRequestBtn'),
    responseStatus: document.getElementById('responseStatus'),
    responseTime: document.getElementById('responseTime'),
    responseBody: document.getElementById('responseBody'),
    
    // Modal
    userModal: document.getElementById('userModal'),
    modalTitle: document.getElementById('modalTitle'),
    userForm: document.getElementById('userForm'),
    closeModal: document.getElementById('closeModal'),
    cancelBtn: document.getElementById('cancelBtn'),
    saveBtn: document.getElementById('saveBtn'),
    userName: document.getElementById('userName'),
    userEmail: document.getElementById('userEmail'),
    userAge: document.getElementById('userAge'),
    userCity: document.getElementById('userCity'),
    
    // Toast
    toastContainer: document.getElementById('toastContainer')
};

// API Helper Functions
class APIClient {
    static async request(endpoint, options = {}) {
        const url = `${CONFIG.API_BASE_URL}${endpoint}`;
        const startTime = Date.now();
        
        try {
            const response = await fetch(url, {
                headers: {
                    'Content-Type': 'application/json',
                    ...options.headers
                },
                ...options
            });
            
            const endTime = Date.now();
            const responseTime = endTime - startTime;
            
            const data = await response.json();
            
            return {
                ok: response.ok,
                status: response.status,
                data: data,
                responseTime: responseTime
            };
        } catch (error) {
            console.error('API Request failed:', error);
            return {
                ok: false,
                status: 0,
                data: { error: error.message },
                responseTime: Date.now() - startTime
            };
        }
    }
    
    static async get(endpoint) {
        return this.request(endpoint, { method: 'GET' });
    }
    
    static async post(endpoint, data) {
        return this.request(endpoint, {
            method: 'POST',
            body: JSON.stringify(data)
        });
    }
    
    static async put(endpoint, data) {
        return this.request(endpoint, {
            method: 'PUT',
            body: JSON.stringify(data)
        });
    }
    
    static async delete(endpoint) {
        return this.request(endpoint, { method: 'DELETE' });
    }
}

// Utility Functions
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('pl-PL', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

function showToast(type, title, message) {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    const iconMap = {
        success: 'fas fa-check-circle',
        error: 'fas fa-exclamation-circle',
        info: 'fas fa-info-circle',
        warning: 'fas fa-exclamation-triangle'
    };
    
    toast.innerHTML = `
        <i class="toast-icon ${iconMap[type]}"></i>
        <div class="toast-content">
            <div class="toast-title">${title}</div>
            <div class="toast-message">${message}</div>
        </div>
        <button class="toast-close">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    const closeBtn = toast.querySelector('.toast-close');
    closeBtn.addEventListener('click', () => {
        toast.remove();
    });
    
    elements.toastContainer.appendChild(toast);
    
    // Auto remove after duration
    setTimeout(() => {
        if (toast.parentNode) {
            toast.remove();
        }
    }, CONFIG.TOAST_DURATION);
}

function updateConnectionStatus(status) {
    const indicator = elements.connectionStatus;
    indicator.className = `status-indicator ${status}`;
    
    const statusText = {
        connected: 'Połączono',
        disconnected: 'Rozłączono',
        connecting: 'Łączenie...'
    };
    
    indicator.querySelector('span').textContent = statusText[status];
}

// Navigation
function initNavigation() {
    elements.navButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const sectionId = btn.dataset.section;
            showSection(sectionId);
            
            // Update active nav button
            elements.navButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });
}

function showSection(sectionId) {
    elements.sections.forEach(section => {
        section.classList.remove('active');
    });
    
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
        
        // Load section specific data
        switch (sectionId) {
            case 'dashboard':
                loadDashboardData();
                break;
            case 'users':
                loadUsers();
                break;
            case 'todos':
                loadTodos();
                break;
        }
    }
}

// Dashboard Functions
async function loadDashboardData() {
    try {
        updateConnectionStatus('connecting');
        
        // Load stats
        const statsResponse = await APIClient.get('/api/stats');
        if (statsResponse.ok) {
            stats = statsResponse.data;
            updateStatsCards();
            updateCitiesChart();
            updateConnectionStatus('connected');
        } else {
            throw new Error('Failed to load stats');
        }
        
        // Load recent activity (users and todos)
        const [usersResponse, todosResponse] = await Promise.all([
            APIClient.get('/api/users?limit=5&sort=created_at&order=desc'),
            APIClient.get('/api/todos')
        ]);
        
        if (usersResponse.ok && todosResponse.ok) {
            updateRecentActivity(usersResponse.data.users, todosResponse.data.todos);
        }
        
    } catch (error) {
        console.error('Failed to load dashboard data:', error);
        updateConnectionStatus('disconnected');
        showToast('error', 'Błąd połączenia', 'Nie można załadować danych dashboard');
    }
}

function updateStatsCards() {
    if (stats.users) {
        elements.totalUsers.textContent = stats.users.total || '0';
        elements.averageAge.textContent = stats.users.averageAge || '0';
    }
    
    if (stats.todos) {
        elements.totalTodos.textContent = stats.todos.total_todos || '0';
        elements.completedTodos.textContent = stats.todos.completed || '0';
    }
}

function updateCitiesChart() {
    if (!stats.cities || stats.cities.length === 0) {
        elements.citiesChart.innerHTML = '<div class="loading">Brak danych o miastach</div>';
        return;
    }
    
    const maxCount = Math.max(...stats.cities.map(c => c.count));
    
    elements.citiesChart.innerHTML = stats.cities.map(city => `
        <div class="city-item">
            <span>${city.city}</span>
            <div class="city-bar">
                <div class="city-progress" style="width: ${(city.count / maxCount) * 100}%"></div>
            </div>
            <span>${city.count}</span>
        </div>
    `).join('');
}

function updateRecentActivity(recentUsers, recentTodos) {
    const activities = [];
    
    // Add recent users
    recentUsers.forEach(user => {
        activities.push({
            type: 'user',
            icon: 'fas fa-user-plus',
            title: `Nowy użytkownik: ${user.name}`,
            time: user.created_at,
            description: user.email
        });
    });
    
    // Add recent todos (last 5)
    recentTodos.slice(0, 5).forEach(todo => {
        activities.push({
            type: 'todo',
            icon: todo.completed ? 'fas fa-check' : 'fas fa-plus',
            title: todo.completed ? `Ukończono: ${todo.title}` : `Nowe zadanie: ${todo.title}`,
            time: todo.created_at,
            description: todo.user_name || 'Nieznany użytkownik'
        });
    });
    
    // Sort by time and take first 8
    activities.sort((a, b) => new Date(b.time) - new Date(a.time));
    const recentActivities = activities.slice(0, 8);
    
    elements.recentActivity.innerHTML = recentActivities.map(activity => `
        <div class="activity-item">
            <div class="activity-icon ${activity.type}">
                <i class="${activity.icon}"></i>
            </div>
            <div class="activity-content">
                <div class="activity-title">${activity.title}</div>
                <div class="activity-description">${activity.description}</div>
                <div class="activity-time">${formatDate(activity.time)}</div>
            </div>
        </div>
    `).join('');
}

// Users Functions
async function loadUsers() {
    try {
        updateConnectionStatus('connecting');
        
        // Build query parameters
        const params = new URLSearchParams({
            page: currentPage,
            limit: 10,
            ...currentFilters
        });
        
        const response = await APIClient.get(`/api/users?${params}`);
        
        if (response.ok) {
            users = response.data.users;
            updateUsersTable();
            updateUsersPagination(response.data);
            updateCityFilter();
            updateConnectionStatus('connected');
        } else {
            throw new Error(response.data.error || 'Failed to load users');
        }
        
    } catch (error) {
        console.error('Failed to load users:', error);
        updateConnectionStatus('disconnected');
        showToast('error', 'Błąd', 'Nie można załadować użytkowników');
        elements.usersTableBody.innerHTML = '<tr><td colspan="7">Błąd ładowania danych</td></tr>';
    }
}

function updateUsersTable() {
    if (users.length === 0) {
        elements.usersTableBody.innerHTML = '<tr><td colspan="7">Brak użytkowników</td></tr>';
        return;
    }
    
    elements.usersTableBody.innerHTML = users.map(user => `
        <tr>
            <td>${user.id}</td>
            <td>${user.name}</td>
            <td>${user.email}</td>
            <td>${user.age || '-'}</td>
            <td>${user.city || '-'}</td>
            <td>${formatDate(user.created_at)}</td>
            <td>
                <div class="action-buttons">
                    <button class="btn btn-small btn-secondary" onclick="editUser(${user.id})">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn btn-small btn-danger" onclick="deleteUser(${user.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
}

function updateUsersPagination(data) {
    const { page, totalPages, total } = data;
    
    if (totalPages <= 1) {
        elements.usersPagination.innerHTML = '';
        return;
    }
    
    let paginationHTML = '';
    
    // Previous button
    paginationHTML += `
        <button ${page === 1 ? 'disabled' : ''} onclick="changePage(${page - 1})">
            <i class="fas fa-chevron-left"></i>
        </button>
    `;
    
    // Page numbers
    for (let i = Math.max(1, page - 2); i <= Math.min(totalPages, page + 2); i++) {
        paginationHTML += `
            <button class="${i === page ? 'active' : ''}" onclick="changePage(${i})">
                ${i}
            </button>
        `;
    }
    
    // Next button
    paginationHTML += `
        <button ${page === totalPages ? 'disabled' : ''} onclick="changePage(${page + 1})">
            <i class="fas fa-chevron-right"></i>
        </button>
    `;
    
    elements.usersPagination.innerHTML = paginationHTML;
}

function changePage(page) {
    currentPage = page;
    loadUsers();
}

function updateCityFilter() {
    if (!stats.cities) return;
    
    const currentValue = elements.cityFilter.value;
    elements.cityFilter.innerHTML = '<option value="">Wszystkie miasta</option>';
    
    stats.cities.forEach(city => {
        const option = document.createElement('option');
        option.value = city.city;
        option.textContent = city.city;
        if (city.city === currentValue) {
            option.selected = true;
        }
        elements.cityFilter.appendChild(option);
    });
}

function applyFilters() {
    currentFilters = {};
    currentPage = 1;
    
    if (elements.cityFilter.value) {
        currentFilters.city = elements.cityFilter.value;
    }
    if (elements.ageMinFilter.value) {
        currentFilters.age_min = elements.ageMinFilter.value;
    }
    if (elements.ageMaxFilter.value) {
        currentFilters.age_max = elements.ageMaxFilter.value;
    }
    if (elements.sortFilter.value) {
        currentFilters.sort = elements.sortFilter.value;
    }
    if (elements.orderFilter.value) {
        currentFilters.order = elements.orderFilter.value;
    }
    
    loadUsers();
}

// User Modal Functions
function showUserModal(user = null) {
    currentUser = user;
    
    if (user) {
        elements.modalTitle.textContent = 'Edytuj użytkownika';
        elements.userName.value = user.name;
        elements.userEmail.value = user.email;
        elements.userAge.value = user.age || '';
        elements.userCity.value = user.city || '';
        elements.saveBtn.innerHTML = '<i class="fas fa-save"></i> Aktualizuj';
    } else {
        elements.modalTitle.textContent = 'Dodaj użytkownika';
        elements.userForm.reset();
        elements.saveBtn.innerHTML = '<i class="fas fa-save"></i> Dodaj';
    }
    
    elements.userModal.classList.add('active');
}

function hideUserModal() {
    elements.userModal.classList.remove('active');
    currentUser = null;
    elements.userForm.reset();
}

async function saveUser(event) {
    event.preventDefault();
    
    const userData = {
        name: elements.userName.value.trim(),
        email: elements.userEmail.value.trim(),
        age: elements.userAge.value ? parseInt(elements.userAge.value) : null,
        city: elements.userCity.value.trim() || null
    };
    
    try {
        let response;
        
        if (currentUser) {
            // Update existing user
            response = await APIClient.put(`/api/users/${currentUser.id}`, userData);
        } else {
            // Create new user
            response = await APIClient.post('/api/users', userData);
        }
        
        if (response.ok) {
            showToast('success', 'Sukces', 
                currentUser ? 'Użytkownik zaktualizowany' : 'Użytkownik dodany');
            hideUserModal();
            loadUsers();
            loadDashboardData(); // Refresh dashboard stats
        } else {
            showToast('error', 'Błąd', response.data.error || 'Operacja nieudana');
        }
        
    } catch (error) {
        console.error('Failed to save user:', error);
        showToast('error', 'Błąd', 'Nie można zapisać użytkownika');
    }
}

async function editUser(userId) {
    try {
        const response = await APIClient.get(`/api/users/${userId}`);
        
        if (response.ok) {
            showUserModal(response.data.user);
        } else {
            showToast('error', 'Błąd', 'Nie można załadować danych użytkownika');
        }
        
    } catch (error) {
        console.error('Failed to load user:', error);
        showToast('error', 'Błąd', 'Nie można załadować użytkownika');
    }
}

async function deleteUser(userId) {
    if (!confirm('Czy na pewno chcesz usunąć tego użytkownika?')) {
        return;
    }
    
    try {
        const response = await APIClient.delete(`/api/users/${userId}`);
        
        if (response.ok) {
            showToast('success', 'Sukces', 'Użytkownik usunięty');
            loadUsers();
            loadDashboardData(); // Refresh dashboard stats
        } else {
            showToast('error', 'Błąd', response.data.error || 'Nie można usunąć użytkownika');
        }
        
    } catch (error) {
        console.error('Failed to delete user:', error);
        showToast('error', 'Błąd', 'Nie można usunąć użytkownika');
    }
}

// Todos Functions
async function loadTodos() {
    try {
        updateConnectionStatus('connecting');
        
        const response = await APIClient.get('/api/todos');
        
        if (response.ok) {
            todos = response.data.todos;
            updateTodosGrid();
            updateConnectionStatus('connected');
        } else {
            throw new Error(response.data.error || 'Failed to load todos');
        }
        
    } catch (error) {
        console.error('Failed to load todos:', error);
        updateConnectionStatus('disconnected');
        showToast('error', 'Błąd', 'Nie można załadować zadań');
        elements.todosGrid.innerHTML = '<div class="loading">Błąd ładowania zadań</div>';
    }
}

function updateTodosGrid() {
    if (todos.length === 0) {
        elements.todosGrid.innerHTML = '<div class="loading">Brak zadań</div>';
        return;
    }
    
    elements.todosGrid.innerHTML = todos.map(todo => `
        <div class="todo-card">
            <div class="todo-header">
                <div>
                    <div class="todo-title">${todo.title}</div>
                    <div class="todo-priority priority-${todo.priority}">
                        ${todo.priority}
                    </div>
                </div>
            </div>
            
            ${todo.description ? `<div class="todo-description">${todo.description}</div>` : ''}
            
            <div class="todo-footer">
                <div class="todo-user">
                    <i class="fas fa-user"></i>
                    ${todo.user_name || 'Nieznany'}
                </div>
                <div class="completion-status ${todo.completed ? 'status-completed' : 'status-pending'}">
                    <i class="fas ${todo.completed ? 'fa-check-circle' : 'fa-clock'}"></i>
                    ${todo.completed ? 'Ukończone' : 'W toku'}
                </div>
            </div>
        </div>
    `).join('');
}

// API Test Functions
function initAPITest() {
    elements.methodSelect.addEventListener('change', () => {
        const method = elements.methodSelect.value;
        elements.bodySection.style.display = ['POST', 'PUT'].includes(method) ? 'block' : 'none';
    });
    
    elements.sendRequestBtn.addEventListener('click', sendTestRequest);
}

async function sendTestRequest() {
    const method = elements.methodSelect.value;
    const url = elements.urlInput.value.trim();
    
    if (!url) {
        showToast('warning', 'Ostrzeżenie', 'Podaj URL endpointu');
        return;
    }
    
    try {
        let body = null;
        if (['POST', 'PUT'].includes(method) && elements.requestBody.value.trim()) {
            try {
                body = JSON.parse(elements.requestBody.value.trim());
            } catch (error) {
                showToast('error', 'Błąd', 'Nieprawidłowy JSON w body');
                return;
            }
        }
        
        // Extract endpoint from URL
        const endpoint = url.replace(CONFIG.API_BASE_URL, '');
        
        let response;
        switch (method) {
            case 'GET':
                response = await APIClient.get(endpoint);
                break;
            case 'POST':
                response = await APIClient.post(endpoint, body);
                break;
            case 'PUT':
                response = await APIClient.put(endpoint, body);
                break;
            case 'DELETE':
                response = await APIClient.delete(endpoint);
                break;
        }
        
        // Update response display
        elements.responseStatus.textContent = `${response.status} ${response.ok ? 'OK' : 'Error'}`;
        elements.responseStatus.className = `status-code ${response.ok ? 'success' : 'error'}`;
        
        elements.responseTime.textContent = `${response.responseTime}ms`;
        
        elements.responseBody.textContent = JSON.stringify(response.data, null, 2);
        
    } catch (error) {
        console.error('Test request failed:', error);
        elements.responseStatus.textContent = 'Error';
        elements.responseStatus.className = 'status-code error';
        elements.responseTime.textContent = '-';
        elements.responseBody.textContent = error.message;
    }
}

function testEndpoint(method, endpoint) {
    elements.methodSelect.value = method;
    elements.urlInput.value = `${CONFIG.API_BASE_URL}${endpoint}`;
    
    // Show/hide body section based on method
    elements.bodySection.style.display = ['POST', 'PUT'].includes(method) ? 'block' : 'none';
    
    // Set default body for POST/PUT requests
    if (method === 'POST' && endpoint === '/api/users') {
        elements.requestBody.value = JSON.stringify({
            name: "Test User",
            email: "test@example.com",
            age: 25,
            city: "Warszawa"
        }, null, 2);
    }
    
    // Auto-send for GET requests
    if (method === 'GET') {
        sendTestRequest();
    }
}

// Event Listeners
function initEventListeners() {
    // Navigation
    initNavigation();
    
    // Users section
    elements.addUserBtn.addEventListener('click', () => showUserModal());
    elements.refreshUsersBtn.addEventListener('click', loadUsers);
    elements.applyFiltersBtn.addEventListener('click', applyFilters);
    
    // Todos section
    elements.refreshTodosBtn.addEventListener('click', loadTodos);
    
    // API Test section
    initAPITest();
    
    // Modal
    elements.closeModal.addEventListener('click', hideUserModal);
    elements.cancelBtn.addEventListener('click', hideUserModal);
    elements.userForm.addEventListener('submit', saveUser);
    
    // Close modal when clicking outside
    elements.userModal.addEventListener('click', (e) => {
        if (e.target === elements.userModal) {
            hideUserModal();
        }
    });
    
    // Filter changes
    [elements.cityFilter, elements.ageMinFilter, elements.ageMaxFilter, 
     elements.sortFilter, elements.orderFilter].forEach(element => {
        element.addEventListener('change', applyFilters);
    });
}

// Auto-refresh functionality
function startAutoRefresh() {
    setInterval(() => {
        const activeSection = document.querySelector('.section.active');
        if (activeSection) {
            const sectionId = activeSection.id;
            switch (sectionId) {
                case 'dashboard':
                    loadDashboardData();
                    break;
                case 'users':
                    loadUsers();
                    break;
                case 'todos':
                    loadTodos();
                    break;
            }
        }
    }, CONFIG.REFRESH_INTERVAL);
}

// Test API connection
async function testConnection() {
    try {
        updateConnectionStatus('connecting');
        const response = await APIClient.get('/');
        
        if (response.ok) {
            updateConnectionStatus('connected');
            return true;
        } else {
            updateConnectionStatus('disconnected');
            return false;
        }
    } catch (error) {
        updateConnectionStatus('disconnected');
        return false;
    }
}

// Initialize Application
async function initApp() {
    // Set up event listeners
    initEventListeners();
    
    // Test connection
    const connected = await testConnection();
    
    if (connected) {
        // Load initial dashboard data
        await loadDashboardData();
        showToast('success', 'Połączono', 'Aplikacja gotowa do użycia');
    } else {
        showToast('error', 'Błąd połączenia', 
            'Nie można połączyć się z API. Sprawdź czy serwer jest uruchomiony na porcie 3001');
    }
    
    // Start auto-refresh
    startAutoRefresh();
}

// Start the application when DOM is loaded
document.addEventListener('DOMContentLoaded', initApp);

// Global functions (needed for onclick handlers)
window.editUser = editUser;
window.deleteUser = deleteUser;
window.changePage = changePage;
window.testEndpoint = testEndpoint;