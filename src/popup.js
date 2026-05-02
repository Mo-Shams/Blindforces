document.addEventListener('DOMContentLoaded', () => {
    const settingsIds = [
        'hideStandings', 'hideTags', 'hideTimeMemory', 
        'hideTutorials', 'delayVerdicts', 'strictVerdicts', 
        'blockOthersSubmissions', 'disableSubmissionUrl', 
        'forceFileUpload', 'filterLanguages'
    ];

    // Theme Switch Management
    const themeToggle = document.getElementById('themeToggle');
    const iconLight = document.getElementById('iconLight');
    const iconDark = document.getElementById('iconDark');
    const root = document.documentElement;
    
    // Initialize Theme State
    chrome.storage.local.get(['theme'], (data) => {
        if (data.theme === 'light') {
            root.setAttribute('data-theme', 'light');
            themeToggle.checked = false; // Knob on the left (Sun)
            iconLight.style.opacity = '1';
            iconDark.style.opacity = '0.4';
        } else {
            root.removeAttribute('data-theme');
            themeToggle.checked = true; // Knob on the right (Moon)
            iconLight.style.opacity = '0.4';
            iconDark.style.opacity = '1';
        }
    });

    // Handle Switch Toggle
    themeToggle.addEventListener('change', (e) => {
        if (e.target.checked) {
            // Knob moved RIGHT -> Dark Mode
            root.removeAttribute('data-theme');
            chrome.storage.local.set({ theme: 'dark' });
            iconLight.style.opacity = '0.4';
            iconDark.style.opacity = '1';
        } else {
            // Knob moved LEFT -> Light Mode
            root.setAttribute('data-theme', 'light');
            chrome.storage.local.set({ theme: 'light' });
            iconLight.style.opacity = '1';
            iconDark.style.opacity = '0.4';
        }
    });

    // Settings Management
    chrome.storage.local.get(settingsIds, (data) => {
        settingsIds.forEach(id => {
            document.getElementById(id).checked = data[id] !== false; 
        });
    });

    settingsIds.forEach(id => {
        document.getElementById(id).addEventListener('change', (e) => {
            chrome.storage.local.set({ [id]: e.target.checked });
        });
    });

    // Bulk Controls
    document.getElementById('enableAll').addEventListener('click', () => {
        settingsIds.forEach(id => { document.getElementById(id).checked = true; });
        const allTrue = settingsIds.reduce((acc, id) => ({...acc, [id]: true}), {});
        chrome.storage.local.set(allTrue);
    });

    document.getElementById('disableAll').addEventListener('click', () => {
        settingsIds.forEach(id => { document.getElementById(id).checked = false; });
        const allFalse = settingsIds.reduce((acc, id) => ({...acc, [id]: false}), {});
        chrome.storage.local.set(allFalse);
    });
});