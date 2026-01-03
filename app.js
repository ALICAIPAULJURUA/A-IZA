// app.js - Updated with improved navigation
const menu = document.querySelector('.nav-categories');
const content = document.getElementById('prayerContent');
const searchInput = document.getElementById('searchInput');
const clearSearch = document.getElementById('clearSearch');
const searchResults = document.getElementById('searchResults');
const recentSections = document.getElementById('recentSections');
const bookmarkedSections = document.getElementById('bookmarkedSections');
const totalSections = document.getElementById('totalSections');
const lastViewed = document.getElementById('lastViewed');
const mobileNavToggle = document.getElementById('mobileNavToggle');
const expandAllBtn = document.getElementById('expandAll');
const collapseAllBtn = document.getElementById('collapseAll');

let currentSection = null;
let fontSize = 1;
let recentSectionsList = [];
let bookmarkedSectionsList = [];
let searchTimeout = null;

// Initialize navigation with categories
function initializeNavigation() {
    console.log('Initializing navigation...');
    
    // Clear existing content except the "All Prayers" category
    const allCategory = menu.querySelector('[data-category="all"]');
    const allCategoryContent = allCategory.querySelector('.category-content');
    allCategoryContent.innerHTML = '';
    
    // Create categories based on prayer sections
    const categories = {
        'all': { name: 'All Prayers', icon: 'fa-star', sections: [] },
        'opening': { name: 'Opening Prayers', icon: 'fa-door-open', sections: [] },
        'confession': { name: 'Confession', icon: 'fa-hands-praying', sections: [] },
        'creed': { name: 'Creed & Belief', icon: 'fa-cross', sections: [] },
        'prayers': { name: 'Liturgical Prayers', icon: 'fa-pray', sections: [] },
        'hymns': { name: 'Hymns & Songs', icon: 'fa-music', sections: [] },
        'closing': { name: 'Closing Prayers', icon: 'fa-flag-checkered', sections: [] }
    };
    
    // Categorize prayer sections
    prayerSections.forEach(section => {
        categories.all.sections.push(section);
        
        // Categorize based on section title/content
        if (section.title.toLowerCase().includes('a\'iza') || 
            section.title.toLowerCase().includes('opening')) {
            categories.opening.sections.push(section);
        } else if (section.title.toLowerCase().includes('creed') || 
                   section.title.toLowerCase().includes('belief')) {
            categories.creed.sections.push(section);
        } else if (section.title.toLowerCase().includes('lord') || 
                   section.title.toLowerCase().includes('prayer')) {
            categories.prayers.sections.push(section);
        } else if (section.title.toLowerCase().includes('ongo') || 
                   section.title.toLowerCase().includes('song') ||
                   section.title.toLowerCase().includes('hymn')) {
            categories.hymns.sections.push(section);
        } else if (section.title.toLowerCase().includes('closing') || 
                   section.title.toLowerCase().includes('asi ndriza')) {
            categories.closing.sections.push(section);
        } else {
            // Default to prayers category
            categories.prayers.sections.push(section);
        }
    });
    
    // Generate category HTML
    menu.innerHTML = '';
    
    Object.entries(categories).forEach(([key, category]) => {
        if (category.sections.length > 0) {
            const categoryHTML = `
                <div class="category" data-category="${key}">
                    <div class="category-header">
                        <i class="fas ${category.icon} category-icon"></i>
                        <h3>${category.name}</h3>
                        <span class="category-count">${category.sections.length}</span>
                        <i class="fas fa-chevron-down category-toggle"></i>
                    </div>
                    <div class="category-content">
                        ${category.sections.map(section => `
                            <div class="nav-section" data-section="${section.id}">
                                <div class="nav-section-title">${section.title}</div>
                                <button class="nav-section-bookmark" data-section="${section.id}">
                                    <i class="far fa-bookmark"></i>
                                </button>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;
            menu.innerHTML += categoryHTML;
        }
    });
    
    // Add event listeners for categories
    document.querySelectorAll('.category-header').forEach(header => {
        header.addEventListener('click', function() {
            const category = this.parentElement;
            category.classList.toggle('active');
        });
    });
    
    // Add event listeners for section selection
    document.querySelectorAll('.nav-section').forEach(section => {
        section.addEventListener('click', function(e) {
            if (!e.target.classList.contains('nav-section-bookmark')) {
                const sectionId = this.dataset.section;
                const sectionData = prayerSections.find(s => s.id === sectionId);
                if (sectionData) {
                    loadSection(sectionData);
                    
                    // Update active state
                    document.querySelectorAll('.nav-section').forEach(s => {
                        s.classList.remove('active');
                    });
                    this.classList.add('active');
                    
                    // Close mobile nav on selection
                    document.querySelector('.main-nav').classList.remove('active');
                }
            }
        });
    });
    
    // Add event listeners for bookmarks
    document.querySelectorAll('.nav-section-bookmark').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            const sectionId = this.dataset.section;
            toggleBookmark(sectionId);
        });
    });
    
    // Add quick links event listeners
    document.querySelectorAll('.quick-link').forEach(btn => {
        btn.addEventListener('click', function() {
            const sectionId = this.dataset.section;
            const sectionData = prayerSections.find(s => s.id === sectionId);
            if (sectionData) {
                loadSection(sectionData);
            }
        });
    });
    
    // Update total sections count
    totalSections.textContent = prayerSections.length;
}

// Load prayer section
function loadSection(section) {
    console.log('Loading section:', section.title);
    
    // Update current section
    currentSection = section;
    
    // Build content
    content.innerHTML = `<div class="section-title">${section.title}</div>`;
    
    section.content.forEach(item => {
        const role = document.createElement('div');
        role.className = `role ${item.role.toLowerCase()}`;
        role.textContent = item.role + ':';
        
        const text = document.createElement('p');
        text.textContent = item.text;
        
        content.appendChild(role);
        content.appendChild(text);
    });
    
    // Update last viewed
    updateLastViewed(section);
    
    // Add to recent sections
    addToRecent(section);
    
    // Update bookmarks UI
    updateBookmarkUI();
    
    // Update page title
    document.title = `${section.title} – Lugbara Sunday Prayer`;
}

// Update last viewed
function updateLastViewed(section) {
    const now = new Date();
    const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    lastViewed.textContent = `${section.title} at ${timeString}`;
    localStorage.setItem('lastPrayerSection', section.title);
    localStorage.setItem('lastPrayerTime', now.toISOString());
}

// Add to recent sections
function addToRecent(section) {
    // Load recent sections from localStorage
    const recent = JSON.parse(localStorage.getItem('recentSections')) || [];
    
    // Remove if already exists
    const existingIndex = recent.findIndex(item => item.id === section.id);
    if (existingIndex > -1) {
        recent.splice(existingIndex, 1);
    }
    
    // Add to beginning
    recent.unshift({
        id: section.id,
        title: section.title,
        time: new Date().toISOString()
    });
    
    // Keep only last 5
    if (recent.length > 5) {
        recent.pop();
    }
    
    // Save and update UI
    localStorage.setItem('recentSections', JSON.stringify(recent));
    updateRecentUI();
}

// Update recent sections UI
function updateRecentUI() {
    const recent = JSON.parse(localStorage.getItem('recentSections')) || [];
    recentSections.innerHTML = '';
    
    if (recent.length === 0) {
        recentSections.innerHTML = '<p class="empty-message">No recent sections</p>';
        return;
    }
    
    recent.forEach(item => {
        const recentItem = document.createElement('div');
        recentItem.className = 'recent-item';
        recentItem.dataset.section = item.id;
        recentItem.innerHTML = `
            <i class="far fa-clock"></i>
            <div class="recent-item-title">${item.title}</div>
        `;
        
        recentItem.addEventListener('click', function() {
            const sectionData = prayerSections.find(s => s.id === this.dataset.section);
            if (sectionData) {
                loadSection(sectionData);
            }
        });
        
        recentSections.appendChild(recentItem);
    });
}

// Toggle bookmark
function toggleBookmark(sectionId) {
    const bookmarks = JSON.parse(localStorage.getItem('bookmarkedSections')) || [];
    const existingIndex = bookmarks.indexOf(sectionId);
    
    if (existingIndex > -1) {
        // Remove bookmark
        bookmarks.splice(existingIndex, 1);
    } else {
        // Add bookmark
        bookmarks.push(sectionId);
    }
    
    localStorage.setItem('bookmarkedSections', JSON.stringify(bookmarks));
    updateBookmarkUI();
}

// Update bookmark UI
function updateBookmarkUI() {
    const bookmarks = JSON.parse(localStorage.getItem('bookmarkedSections')) || [];
    bookmarkedSections.innerHTML = '';
    
    if (bookmarks.length === 0) {
        bookmarkedSections.innerHTML = '<p class="empty-message">No bookmarks yet</p>';
        return;
    }
    
    bookmarks.forEach(sectionId => {
        const section = prayerSections.find(s => s.id === sectionId);
        if (section) {
            const bookmarkItem = document.createElement('div');
            bookmarkItem.className = 'bookmark-item';
            bookmarkItem.dataset.section = sectionId;
            bookmarkItem.innerHTML = `
                <i class="fas fa-bookmark"></i>
                <div class="bookmark-item-title">${section.title}</div>
                <button class="bookmark-item-remove">
                    <i class="fas fa-times"></i>
                </button>
            `;
            
            bookmarkItem.addEventListener('click', function(e) {
                if (!e.target.closest('.bookmark-item-remove')) {
                    loadSection(section);
                }
            });
            
            const removeBtn = bookmarkItem.querySelector('.bookmark-item-remove');
            removeBtn.addEventListener('click', function(e) {
                e.stopPropagation();
                toggleBookmark(sectionId);
            });
            
            bookmarkedSections.appendChild(bookmarkItem);
        }
    });
    
    // Update bookmark buttons in navigation
    document.querySelectorAll('.nav-section-bookmark').forEach(btn => {
        const sectionId = btn.dataset.section;
        const icon = btn.querySelector('i');
        if (bookmarks.includes(sectionId)) {
            btn.classList.add('bookmarked');
            icon.className = 'fas fa-bookmark';
        } else {
            btn.classList.remove('bookmarked');
            icon.className = 'far fa-bookmark';
        }
    });
}

// Search functionality
function initializeSearch() {
    searchInput.addEventListener('input', function() {
        clearTimeout(searchTimeout);
        
        searchTimeout = setTimeout(() => {
            const searchTerm = this.value.toLowerCase().trim();
            
            if (searchTerm === '') {
                clearSearchResults();
                return;
            }
            
            // Search in sections
            const results = prayerSections.filter(section => {
                return section.title.toLowerCase().includes(searchTerm) ||
                       section.content.some(item => item.text.toLowerCase().includes(searchTerm));
            });
            
            displaySearchResults(results, searchTerm);
        }, 300);
    });
    
    clearSearch.addEventListener('click', function() {
        searchInput.value = '';
        clearSearchResults();
        searchInput.focus();
    });
}

// Display search results
function displaySearchResults(results, searchTerm) {
    // Update search stats
    const resultCount = results.length;
    searchResults.textContent = resultCount === 0 
        ? `No results found for "${searchTerm}"`
        : `Found ${resultCount} section${resultCount === 1 ? '' : 's'} for "${searchTerm}"`;
    
    // Highlight matching sections in navigation
    document.querySelectorAll('.nav-section').forEach(section => {
        const sectionId = section.dataset.section;
        const sectionData = prayerSections.find(s => s.id === sectionId);
        const isMatch = results.some(result => result.id === sectionId);
        
        if (isMatch) {
            section.style.display = 'flex';
            // Expand parent category
            const category = section.closest('.category');
            category.classList.add('active');
        } else {
            section.style.display = 'none';
        }
    });
    
    // Update category counts
    document.querySelectorAll('.category').forEach(category => {
        const visibleSections = category.querySelectorAll('.nav-section[style="display: flex;"]').length;
        const countElement = category.querySelector('.category-count');
        if (countElement) {
            countElement.textContent = visibleSections;
        }
    });
}

// Clear search results
function clearSearchResults() {
    searchResults.textContent = 'Showing all sections';
    
    // Show all sections
    document.querySelectorAll('.nav-section').forEach(section => {
        section.style.display = 'flex';
    });
    
    // Update category counts to original
    document.querySelectorAll('.category').forEach(category => {
        const sections = category.querySelectorAll('.nav-section').length;
        const countElement = category.querySelector('.category-count');
        if (countElement) {
            countElement.textContent = sections;
        }
    });
}

// Theme toggle
document.getElementById('themeToggle').onclick = () => {
    document.body.classList.toggle('dark');
    const isDark = document.body.classList.contains('dark');
    document.getElementById('themeToggle').innerHTML = `<i class="fas ${isDark ? 'fa-sun' : 'fa-moon'}"></i> <span class="btn-text">${isDark ? 'Light Mode' : 'Dark Mode'}</span>`;
    localStorage.setItem('darkMode', isDark);
};

// Font size controls
document.getElementById('fontIncrease').onclick = () => {
    if (fontSize < 1.5) {
        fontSize += 0.1;
        updateFontSize();
    }
};

document.getElementById('fontDecrease').onclick = () => {
    if (fontSize > 0.7) {
        fontSize -= 0.1;
        updateFontSize();
    }
};

function updateFontSize() {
    document.documentElement.style.fontSize = `${fontSize}rem`;
    localStorage.setItem('fontSize', fontSize);
}

// Print functionality
document.getElementById('printBtn').onclick = () => {
    if (!currentSection) {
        alert('Please select a prayer section first.');
        return;
    }
    window.print();
};

// Mobile navigation toggle
mobileNavToggle.addEventListener('click', () => {
    document.querySelector('.main-nav').classList.toggle('active');
});

// Expand/Collapse all categories
expandAllBtn.addEventListener('click', () => {
    document.querySelectorAll('.category').forEach(category => {
        category.classList.add('active');
    });
});

collapseAllBtn.addEventListener('click', () => {
    document.querySelectorAll('.category').forEach(category => {
        category.classList.remove('active');
    });
});

// Modal functionality
const aboutModal = document.getElementById('aboutModal');
const helpModal = document.getElementById('helpModal');
const feedbackModal = document.getElementById('feedbackModal');
const shareModal = document.getElementById('shareModal');
const aboutBtn = document.getElementById('aboutBtn');
const helpBtn = document.getElementById('helpBtn');
const feedbackBtn = document.getElementById('feedbackBtn');
const shareBtn = document.getElementById('shareBtn');
const closeModalButtons = document.querySelectorAll('.close-modal');

aboutBtn.onclick = () => aboutModal.style.display = 'block';
helpBtn.onclick = () => helpModal.style.display = 'block';
feedbackBtn.onclick = () => feedbackModal.style.display = 'block';
shareBtn.onclick = () => shareModal.style.display = 'block';

closeModalButtons.forEach(btn => {
    btn.onclick = function() {
        this.closest('.modal').style.display = 'none';
    };
});

window.onclick = (e) => {
    if (e.target.classList.contains('modal')) {
        e.target.style.display = 'none';
    }
};

// Feedback form
document.getElementById('feedbackForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const name = document.getElementById('feedbackName').value;
    const message = document.getElementById('feedbackMessage').value;
    
    // In a real app, you would send this to a server
    console.log('Feedback received:', { name, message });
    
    alert('Thank you for your feedback!');
    this.reset();
    feedbackModal.style.display = 'none';
});

// Share functionality
document.querySelectorAll('.share-option').forEach(btn => {
    btn.addEventListener('click', function() {
        const type = this.dataset.type;
        const url = window.location.href;
        const title = 'Lugbara Sunday Prayer App';
        
        switch(type) {
            case 'link':
                navigator.clipboard.writeText(url).then(() => {
                    alert('Link copied to clipboard!');
                });
                break;
            case 'whatsapp':
                window.open(`https://wa.me/?text=${encodeURIComponent(title + ': ' + url)}`, '_blank');
                break;
            case 'facebook':
                window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank');
                break;
            case 'email':
                window.open(`mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent('Check out this prayer app: ' + url)}`);
                break;
        }
        
        shareModal.style.display = 'none';
    });
});

// Set current year
document.getElementById('currentYear').textContent = new Date().getFullYear();

// Load saved preferences
function loadPreferences() {
    // Load dark mode
    const darkMode = localStorage.getItem('darkMode') === 'true';
    if (darkMode) {
        document.body.classList.add('dark');
        document.getElementById('themeToggle').innerHTML = '<i class="fas fa-sun"></i> <span class="btn-text">Light Mode</span>';
    }
    
    // Load font size
    const savedSize = localStorage.getItem('fontSize');
    if (savedSize) {
        fontSize = parseFloat(savedSize);
        updateFontSize();
    }
    
    // Load last section
    const lastSectionTitle = localStorage.getItem('lastPrayerSection');
    if (lastSectionTitle) {
        const section = prayerSections.find(s => s.title === lastSectionTitle);
        if (section) {
            loadSection(section);
            return;
        }
    }
    
    // Load first section if nothing saved
    if (prayerSections.length > 0) {
        loadSection(prayerSections[0]);
    }
    
    // Update recent sections and bookmarks
    updateRecentUI();
    updateBookmarkUI();
}

// Initialize app when DOM is loaded
function initApp() {
    console.log('Initializing app...');
    initializeNavigation();
    initializeSearch();
    loadPreferences();
}

// Start the app
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
} else {
    initApp();
}