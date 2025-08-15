// Admin Panel JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const adminPanel = document.getElementById('adminPanel');
    const closeAdminPanel = document.getElementById('closeAdminPanel');
    const toggleAdminPanel = document.getElementById('toggleAdminPanel');
    const saveSettings = document.getElementById('saveSettings');
    const resetSettings = document.getElementById('resetSettings');
    const spacingSlider = document.getElementById('gallerySpacing');
    const spacingValue = document.getElementById('spacingValue');
    
    // Initialize
    loadSettings();
    
    // Event Listeners
    closeAdminPanel.addEventListener('click', function() {
        adminPanel.classList.add('hidden');
    });
    
    toggleAdminPanel.addEventListener('click', function() {
        adminPanel.classList.toggle('hidden');
    });
    
    spacingSlider.addEventListener('input', function() {
        spacingValue.textContent = this.value + 'px';
    });
    
    saveSettings.addEventListener('click', function() {
        saveSettingsToStorage();
        applySettings();
        alert('Settings saved successfully!');
    });
    
    resetSettings.addEventListener('click', function() {
        resetToDefaults();
        applySettings();
        alert('Settings reset to defaults!');
    });
    
    // Functions
    function loadSettings() {
        const settings = JSON.parse(localStorage.getItem('gallerySettings')) || getDefaultSettings();
        
        // Apply settings to form
        document.getElementById('primaryColor').value = settings.primaryColor;
        document.getElementById('secondaryColor').value = settings.secondaryColor;
        document.getElementById('accentColor').value = settings.accentColor;
        document.getElementById('textColor').value = settings.textColor;
        document.getElementById('backgroundColor').value = settings.backgroundColor;
        document.getElementById('thumbnailSize').value = settings.thumbnailSize;
        document.getElementById('gallerySpacing').value = settings.gallerySpacing;
        spacingValue.textContent = settings.gallerySpacing + 'px';
        document.getElementById('lightboxBg').value = settings.lightboxBg;
        document.getElementById('showNavigation').checked = settings.showNavigation;
    }
    
    function saveSettingsToStorage() {
        const settings = {
            primaryColor: document.getElementById('primaryColor').value,
            secondaryColor: document.getElementById('secondaryColor').value,
            accentColor: document.getElementById('accentColor').value,
            textColor: document.getElementById('textColor').value,
            backgroundColor: document.getElementById('backgroundColor').value,
            thumbnailSize: document.getElementById('thumbnailSize').value,
            gallerySpacing: document.getElementById('gallerySpacing').value,
            lightboxBg: document.getElementById('lightboxBg').value,
            showNavigation: document.getElementById('showNavigation').checked
        };
        
        localStorage.setItem('gallerySettings', JSON.stringify(settings));
    }
    
    function applySettings() {
        const settings = JSON.parse(localStorage.getItem('gallerySettings')) || getDefaultSettings();
        
        // Apply CSS variables to root
        const root = document.documentElement;
        root.style.setProperty('--primary-color', settings.primaryColor);
        root.style.setProperty('--secondary-color', settings.secondaryColor);
        root.style.setProperty('--accent-color', settings.accentColor);
        root.style.setProperty('--text-color', settings.textColor);
        root.style.setProperty('--background-color', settings.backgroundColor);
        root.style.setProperty('--thumbnail-size', settings.thumbnailSize + 'px');
        root.style.setProperty('--gallery-spacing', settings.gallerySpacing + 'px');
        root.style.setProperty('--lightbox-bg', `rgba(${hexToRgb(settings.lightboxBg).r}, ${hexToRgb(settings.lightboxBg).g}, ${hexToRgb(settings.lightboxBg).b}, 0.9)`);
    }
    
    function resetToDefaults() {
        const defaultSettings = getDefaultSettings();
        localStorage.setItem('gallerySettings', JSON.stringify(defaultSettings));
        loadSettings();
    }
    
    function getDefaultSettings() {
        return {
            primaryColor: '#3498db',
            secondaryColor: '#2ecc71',
            accentColor: '#e74c3c',
            textColor: '#333333',
            backgroundColor: '#f5f5f5',
            thumbnailSize: '250',
            gallerySpacing: '20',
            lightboxBg: '#000000',
            showNavigation: true
        };
    }
    
    function hexToRgb(hex) {
        const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
        return result ? {
            r: parseInt(result[1], 16),
            g: parseInt(result[2], 16),
            b: parseInt(result[3], 16)
        } : { r: 0, g: 0, b: 0 };
    }
    
    // Apply settings on page load
    applySettings();
});