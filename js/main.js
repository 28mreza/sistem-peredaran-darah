// ==========================================
// MAIN MODULE - Core Application Logic
// ==========================================

(function() {
    // DOM Elements
    let loadingScreen, navToggle, navMenu, navLinks, bottomNavItems;
    let fullscreenPrompt, enterFullscreenBtn, skipFullscreenBtn, fullscreenToggle;

    // Initialize application
    function init() {
        // Cache DOM elements
        loadingScreen = document.getElementById('loading-screen');
        navToggle = document.getElementById('navToggle');
        navMenu = document.getElementById('navMenu');
        navLinks = document.querySelectorAll('.nav-link');
        bottomNavItems = document.querySelectorAll('.bottom-nav-item');
        fullscreenPrompt = document.getElementById('fullscreen-prompt');
        enterFullscreenBtn = document.getElementById('enterFullscreenBtn');
        skipFullscreenBtn = document.getElementById('skipFullscreenBtn');
        fullscreenToggle = document.getElementById('fullscreenToggle');

        // Setup fullscreen prompt
        setupFullscreenPrompt();

        // Setup loading screen
        hideLoadingScreen();

        // Setup navigation
        setupNavigation();

        // Setup bottom navigation for mobile
        setupBottomNavigation();

        // Setup smooth scroll
        setupSmoothScroll();

        // Setup section observers
        setupSectionObservers();

        // Initialize modules based on hash
        handleInitialHash();

        // Touch optimization for IFP
        optimizeForTouch();

        console.log('🫀 Sistem Peredaran Darah - Website Initialized');
    }

    // Setup fullscreen prompt and controls
    function setupFullscreenPrompt() {
        // Check if user already dismissed the prompt in this session
        const promptDismissed = sessionStorage.getItem('fullscreenPromptDismissed');
        
        if (promptDismissed && fullscreenPrompt) {
            fullscreenPrompt.classList.add('hidden');
        }

        // Enter fullscreen button
        if (enterFullscreenBtn) {
            enterFullscreenBtn.addEventListener('click', () => {
                enterFullscreen();
                hideFullscreenPrompt();
            });
        }

        // Skip button
        if (skipFullscreenBtn) {
            skipFullscreenBtn.addEventListener('click', () => {
                hideFullscreenPrompt();
            });
        }

        // Fullscreen toggle in navbar
        if (fullscreenToggle) {
            fullscreenToggle.addEventListener('click', toggleFullscreen);
            
            // Update icon based on fullscreen state
            document.addEventListener('fullscreenchange', updateFullscreenIcon);
            document.addEventListener('webkitfullscreenchange', updateFullscreenIcon);
        }
    }

    // Hide fullscreen prompt
    function hideFullscreenPrompt() {
        if (fullscreenPrompt) {
            fullscreenPrompt.classList.add('hidden');
            sessionStorage.setItem('fullscreenPromptDismissed', 'true');
        }
    }

    // Enter fullscreen mode
    function enterFullscreen() {
        const elem = document.documentElement;
        
        if (elem.requestFullscreen) {
            elem.requestFullscreen();
        } else if (elem.webkitRequestFullscreen) { /* Safari */
            elem.webkitRequestFullscreen();
        } else if (elem.msRequestFullscreen) { /* IE11 */
            elem.msRequestFullscreen();
        }
    }

    // Exit fullscreen mode
    function exitFullscreen() {
        if (document.exitFullscreen) {
            document.exitFullscreen();
        } else if (document.webkitExitFullscreen) { /* Safari */
            document.webkitExitFullscreen();
        } else if (document.msExitFullscreen) { /* IE11 */
            document.msExitFullscreen();
        }
    }

    // Toggle fullscreen
    function toggleFullscreen() {
        if (!document.fullscreenElement && !document.webkitFullscreenElement) {
            enterFullscreen();
        } else {
            exitFullscreen();
        }
    }

    // Update fullscreen toggle icon
    function updateFullscreenIcon() {
        if (!fullscreenToggle) return;
        
        const icon = fullscreenToggle.querySelector('i');
        if (document.fullscreenElement || document.webkitFullscreenElement) {
            icon.className = 'fas fa-compress';
            fullscreenToggle.title = 'Keluar Fullscreen';
        } else {
            icon.className = 'fas fa-expand';
            fullscreenToggle.title = 'Masuk Fullscreen';
        }
    }

    // Hide loading screen
    function hideLoadingScreen() {
        window.addEventListener('load', () => {
            setTimeout(() => {
                if (loadingScreen) {
                    loadingScreen.classList.add('hidden');
                }
            }, 1500);
        });

        // Fallback - hide after 3 seconds
        setTimeout(() => {
            if (loadingScreen) {
                loadingScreen.classList.add('hidden');
            }
        }, 3000);
    }

    // Setup navigation
    function setupNavigation() {
        // Mobile menu toggle
        if (navToggle) {
            navToggle.addEventListener('click', () => {
                navMenu.classList.toggle('active');
                const icon = navToggle.querySelector('i');
                if (icon) {
                    icon.className = navMenu.classList.contains('active') ? 'fas fa-times' : 'fas fa-bars';
                }
            });
        }

        // Nav link clicks
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href').substring(1);
                navigateTo(targetId);

                // Close mobile menu
                if (navMenu) {
                    navMenu.classList.remove('active');
                }
                if (navToggle) {
                    const icon = navToggle.querySelector('i');
                    if (icon) icon.className = 'fas fa-bars';
                }
            });
        });

        // Close menu on outside click
        document.addEventListener('click', (e) => {
            if (navMenu && navMenu.classList.contains('active')) {
                if (!navMenu.contains(e.target) && !navToggle.contains(e.target)) {
                    navMenu.classList.remove('active');
                    const icon = navToggle.querySelector('i');
                    if (icon) icon.className = 'fas fa-bars';
                }
            }
        });
    }

    // Setup bottom navigation for mobile
    function setupBottomNavigation() {
        bottomNavItems.forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = item.getAttribute('data-section');
                navigateTo(targetId);
            });
        });
    }

    // Navigate to section
    function navigateTo(sectionId) {
        // Update URL hash
        history.pushState(null, null, `#${sectionId}`);

        // Stop all 3D audio when leaving media3d section
        if (typeof Heart3DModule !== 'undefined') {
            Heart3DModule.stopAllAudio();
        }

        // Hide all sections
        document.querySelectorAll('.section').forEach(section => {
            section.classList.remove('active');
        });

        // Show target section
        const targetSection = document.getElementById(sectionId);
        if (targetSection) {
            targetSection.classList.add('active');

            // Initialize section-specific modules
            initSectionModule(sectionId);

            // Scroll to top of section
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        }

        // Update nav links (top navbar)
        navLinks.forEach(link => {
            const linkTarget = link.getAttribute('href').substring(1);
            link.classList.toggle('active', linkTarget === sectionId);
        });

        // Update bottom nav items
        bottomNavItems.forEach(item => {
            const itemTarget = item.getAttribute('data-section');
            item.classList.toggle('active', itemTarget === sectionId);
        });
    }

    // Initialize section-specific modules
    function initSectionModule(sectionId) {
        switch (sectionId) {
            case 'flipbook':
                if (typeof FlipbookModule !== 'undefined') {
                    FlipbookModule.init();
                }
                break;
            case 'media3d':
                if (typeof Heart3DModule !== 'undefined') {
                    Heart3DModule.init();
                    // Setup 3D canvas control buttons
                    setup3DControls();
                    // Play heartbeat sound when entering 3D section
                    setTimeout(() => {
                        Heart3DModule.playHeartbeat();
                    }, 500);
                }
                break;
            case 'refleksi':
                if (typeof ReflectionModule !== 'undefined') {
                    ReflectionModule.init();
                }
                break;
        }
    }

    // Setup 3D canvas control buttons
    function setup3DControls() {
        const toggleMarkersBtn = document.getElementById('toggleMarkersBtn');
        const resetViewBtn = document.getElementById('resetViewBtn');

        if (toggleMarkersBtn && !toggleMarkersBtn.hasAttribute('data-initialized')) {
            toggleMarkersBtn.setAttribute('data-initialized', 'true');
            let markersVisible = true;
            toggleMarkersBtn.classList.add('active');

            toggleMarkersBtn.addEventListener('click', () => {
                markersVisible = !markersVisible;
                if (typeof Heart3DModule !== 'undefined') {
                    Heart3DModule.toggleMarkers(markersVisible);
                }
                toggleMarkersBtn.classList.toggle('active', markersVisible);
            });
        }

        if (resetViewBtn && !resetViewBtn.hasAttribute('data-initialized')) {
            resetViewBtn.setAttribute('data-initialized', 'true');

            resetViewBtn.addEventListener('click', () => {
                if (typeof Heart3DModule !== 'undefined') {
                    Heart3DModule.resetView();
                }
                // Reset info panel
                const titleEl = document.getElementById('partTitle');
                const descEl = document.getElementById('partDescription');
                if (titleEl) titleEl.textContent = 'Jantung Manusia';
                if (descEl) descEl.textContent = 'Sentuh bagian jantung atau klik penanda untuk melihat informasi detail. Gunakan jari untuk memutar model 3D.';
                
                // Remove active class from buttons
                document.querySelectorAll('.part-btn').forEach(btn => btn.classList.remove('active'));
            });
        }
    }

    // Setup smooth scroll
    function setupSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                const href = this.getAttribute('href');
                if (href !== '#') {
                    e.preventDefault();
                    const targetId = href.substring(1);
                    navigateTo(targetId);
                }
            });
        });
    }

    // Setup section observers
    function setupSectionObservers() {
        // Handle browser back/forward
        window.addEventListener('popstate', () => {
            const hash = window.location.hash.substring(1) || 'home';
            navigateTo(hash);
        });
    }

    // Handle initial hash on page load
    function handleInitialHash() {
        const hash = window.location.hash.substring(1);
        if (hash && hash !== 'home') {
            // Delay to ensure DOM is ready
            setTimeout(() => {
                navigateTo(hash);
            }, 100);
        }
    }

    // Optimize for touch devices (IFP, tablets, phones)
    function optimizeForTouch() {
        // Detect touch device
        const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;

        if (isTouchDevice) {
            document.body.classList.add('touch-device');

            // Prevent double-tap zoom
            let lastTouchEnd = 0;
            document.addEventListener('touchend', (e) => {
                const now = Date.now();
                if (now - lastTouchEnd <= 300) {
                    e.preventDefault();
                }
                lastTouchEnd = now;
            }, { passive: false });

            // Add touch feedback
            document.querySelectorAll('button, .feature-card, .game-option, .tip-card, .part-btn').forEach(el => {
                el.addEventListener('touchstart', () => {
                    el.style.transform = 'scale(0.98)';
                }, { passive: true });

                el.addEventListener('touchend', () => {
                    el.style.transform = '';
                }, { passive: true });
            });
        }

        // Handle orientation change
        window.addEventListener('orientationchange', () => {
            // Refresh 3D view on orientation change
            setTimeout(() => {
                if (typeof Heart3DModule !== 'undefined' && document.getElementById('media3d').classList.contains('active')) {
                    // Trigger resize
                    window.dispatchEvent(new Event('resize'));
                }
            }, 100);
        });
    }

    // Expose navigateTo globally
    window.navigateTo = navigateTo;

    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    // Service Worker Registration (for offline support - optional)
    if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
            // Uncomment to enable service worker
            // navigator.serviceWorker.register('/sw.js').then(registration => {
            //     console.log('SW registered:', registration.scope);
            // });
        });
    }

})();

// Utility Functions
const Utils = {
    // Debounce function
    debounce: function(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },

    // Throttle function
    throttle: function(func, limit) {
        let inThrottle;
        return function(...args) {
            if (!inThrottle) {
                func.apply(this, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    },

    // Format number
    formatNumber: function(num) {
        return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    },

    // Random integer
    randomInt: function(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    },

    // Check if element is in viewport
    isInViewport: function(element) {
        const rect = element.getBoundingClientRect();
        return (
            rect.top >= 0 &&
            rect.left >= 0 &&
            rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.right <= (window.innerWidth || document.documentElement.clientWidth)
        );
    },

    // Animate value
    animateValue: function(element, start, end, duration) {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            element.textContent = Math.floor(progress * (end - start) + start);
            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        window.requestAnimationFrame(step);
    }
};

// Make Utils available globally
window.Utils = Utils;
