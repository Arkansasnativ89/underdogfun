// Configuration constants
const CONTRACT_ADDRESS = 'B4aJyVCibxP1J95RccZ57DPJWEfkkzUDbm9DuFD9bonk';

const LINKS = {
    buy: 'https://bonk.fun/token/B4aJyVCibxP1J95RccZ57DPJWEfkkzUDbm9DuFD9bonk',
    dex: 'https://dexscreener.com/solana/cuar9cygcsr4hvvbyctb1qhzkc8uugrt8rqrc4nbyaoa',
    x: 'https://x.com/underdog_solana',
    telegram: 'https://t.me/sol_underdog',
    community: 'https://x.com/i/communities/1939136937173868867'
};

const MEMES = [
    'meme01.jpg',
    'meme02.jpg',
    'meme03.png'
];

// DOM elements
const copyBtn = document.getElementById('copy-btn');
const contractAddress = document.getElementById('contract-address');
const memesGallery = document.getElementById('memes-gallery');
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightbox-image');
const lightboxClose = document.getElementById('lightbox-close');
const currentYearSpan = document.getElementById('current-year');

// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // Set current year in footer
    currentYearSpan.textContent = new Date().getFullYear();
    
    // Set contract address
    contractAddress.textContent = CONTRACT_ADDRESS;
    
    // Initialize copy functionality
    setupCopyButton();
    
    // Setup external links
    setupExternalLinks();
    
    // Load memes gallery
    loadMemesGallery();
    
    // Setup lightbox
    setupLightbox();
    
    // Setup smooth scrolling for navigation
    setupSmoothScrolling();
    
    // Setup keyboard navigation
    setupKeyboardNavigation();
}

// Copy button functionality
function setupCopyButton() {
    copyBtn.addEventListener('click', async function() {
        try {
            await navigator.clipboard.writeText(CONTRACT_ADDRESS);
            showCopySuccess();
        } catch (err) {
            // Fallback for older browsers
            fallbackCopyTextToClipboard(CONTRACT_ADDRESS);
        }
    });
}

function showCopySuccess() {
    const originalText = copyBtn.textContent;
    copyBtn.textContent = 'Copied!';
    copyBtn.classList.add('copied');
    
    setTimeout(() => {
        copyBtn.textContent = originalText;
        copyBtn.classList.remove('copied');
    }, 2000);
}

function fallbackCopyTextToClipboard(text) {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.left = '-999999px';
    textArea.style.top = '-999999px';
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    
    try {
        document.execCommand('copy');
        showCopySuccess();
    } catch (err) {
        console.error('Fallback: Oops, unable to copy', err);
    }
    
    document.body.removeChild(textArea);
}

// External links setup
function setupExternalLinks() {
    const linkElements = document.querySelectorAll('[data-action]');
    
    linkElements.forEach(element => {
        const action = element.getAttribute('data-action');
        if (LINKS[action]) {
            element.href = LINKS[action];
        }
    });
}

// Memes gallery
function loadMemesGallery() {
    memesGallery.innerHTML = '';
    
    MEMES.forEach((filename, index) => {
        const memeItem = createMemeItem(filename, index);
        memesGallery.appendChild(memeItem);
    });
}

function createMemeItem(filename, index) {
    const item = document.createElement('div');
    item.className = 'meme-item';
    item.setAttribute('tabindex', '0');
    item.setAttribute('role', 'button');
    item.setAttribute('aria-label', `View meme ${getAltTextFromFilename(filename)}`);
    
    const img = document.createElement('img');
    img.src = `./assets/memes/${filename}`;
    img.alt = getAltTextFromFilename(filename);
    img.loading = 'lazy';
    
    // Handle image load errors
    img.addEventListener('error', function() {
        this.src = createPlaceholderDataURL();
        this.alt = 'Meme placeholder';
    });
    
    item.appendChild(img);
    
    // Click and keyboard events
    item.addEventListener('click', () => openLightbox(img.src, img.alt));
    item.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openLightbox(img.src, img.alt);
        }
    });
    
    return item;
}

function getAltTextFromFilename(filename) {
    return filename.split('.')[0].replace(/[_-]/g, ' ');
}

function createPlaceholderDataURL() {
    // Create a simple SVG placeholder
    const svg = `
        <svg width="200" height="200" xmlns="http://www.w3.org/2000/svg">
            <rect width="200" height="200" fill="#f0f0f0" stroke="#ddd" stroke-width="2"/>
            <text x="100" y="100" text-anchor="middle" dy=".3em" font-family="sans-serif" font-size="14" fill="#999">
                Meme Coming Soon
            </text>
        </svg>
    `;
    return `data:image/svg+xml;base64,${btoa(svg)}`;
}

// Lightbox functionality
function setupLightbox() {
    lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', function(e) {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });
    
    // Keyboard events for lightbox
    document.addEventListener('keydown', function(e) {
        if (lightbox.classList.contains('active') && e.key === 'Escape') {
            closeLightbox();
        }
    });
}

function openLightbox(src, alt) {
    lightboxImage.src = src;
    lightboxImage.alt = alt;
    lightbox.classList.add('active');
    lightbox.setAttribute('aria-hidden', 'false');
    
    // Focus management
    lightboxClose.focus();
    
    // Trap focus in lightbox
    trapFocus(lightbox);
}

function closeLightbox() {
    lightbox.classList.remove('active');
    lightbox.setAttribute('aria-hidden', 'true');
    
    // Return focus to the meme that was clicked
    const activeElement = document.activeElement;
    if (activeElement && activeElement.closest('.meme-item')) {
        activeElement.closest('.meme-item').focus();
    }
}

function trapFocus(element) {
    const focusableElements = element.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
    const firstFocusableElement = focusableElements[0];
    const lastFocusableElement = focusableElements[focusableElements.length - 1];
    
    element.addEventListener('keydown', function(e) {
        if (e.key === 'Tab') {
            if (e.shiftKey) {
                if (document.activeElement === firstFocusableElement) {
                    lastFocusableElement.focus();
                    e.preventDefault();
                }
            } else {
                if (document.activeElement === lastFocusableElement) {
                    firstFocusableElement.focus();
                    e.preventDefault();
                }
            }
        }
    });
}

// Smooth scrolling for navigation
function setupSmoothScrolling() {
    const navLinks = document.querySelectorAll('.nav a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Keyboard navigation enhancements
function setupKeyboardNavigation() {
    // Add focus indicators for better keyboard navigation
    const focusableElements = document.querySelectorAll('a, button, [tabindex]:not([tabindex="-1"])');
    
    focusableElements.forEach(element => {
        element.addEventListener('focus', function() {
            this.setAttribute('data-focus-visible', 'true');
        });
        
        element.addEventListener('blur', function() {
            this.removeAttribute('data-focus-visible');
        });
    });
}

// Utility function to update contract address (for easy updates)
window.updateContractAddress = function(newAddress) {
    CONTRACT_ADDRESS = newAddress;
    contractAddress.textContent = newAddress;
    console.log('Contract address updated to:', newAddress);
};

// Utility function to update links (for easy updates)
window.updateLinks = function(newLinks) {
    Object.assign(LINKS, newLinks);
    setupExternalLinks();
    console.log('Links updated:', LINKS);
};

// Utility function to add memes (for easy updates)
window.addMemes = function(newMemes) {
    MEMES.push(...newMemes);
    loadMemesGallery();
    console.log('Memes updated:', MEMES);
};
