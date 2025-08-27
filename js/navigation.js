// Navigation functionality for Revue Médicale de l'Uélé

document.addEventListener('DOMContentLoaded', function() {
    // Mobile Menu Toggle
    initMobileMenu();
    
    // Mobile Submenu Toggle
    initMobileSubmenu();
    
    // Sticky Navigation
    initStickyNav();
    
    // Active Menu Item
    highlightActiveMenuItem();
});

// Mobile Menu Toggle
function initMobileMenu() {
    const menuToggle = document.querySelector('.mobile-menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (!menuToggle || !navMenu) return;
    
    menuToggle.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        
        // Toggle icon between bars and X
        const icon = this.querySelector('i');
        if (icon.classList.contains('fa-bars')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', function(e) {
        const isClickInsideMenu = navMenu.contains(e.target);
        const isClickOnToggle = menuToggle.contains(e.target);
        
        if (!isClickInsideMenu && !isClickOnToggle && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            
            const icon = menuToggle.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });
}

// Mobile Submenu Toggle
function initMobileSubmenu() {
    const hasSubmenuItems = document.querySelectorAll('.has-submenu > a');
    
    hasSubmenuItems.forEach(item => {
        // Create a click handler for small screens
        const mediaQuery = window.matchMedia('(max-width: 992px)');
        
        const handleSubmenuClick = (e) => {
            if (mediaQuery.matches) {
                e.preventDefault();
                
                const parent = item.parentElement;
                const submenu = parent.querySelector('.submenu');
                const chevron = item.querySelector('.fa-chevron-down');
                
                // Toggle submenu
                submenu.classList.toggle('active');
                
                // Toggle chevron icon
                if (chevron) {
                    if (submenu.classList.contains('active')) {
                        chevron.classList.remove('fa-chevron-down');
                        chevron.classList.add('fa-chevron-up');
                    } else {
                        chevron.classList.remove('fa-chevron-up');
                        chevron.classList.add('fa-chevron-down');
                    }
                }
                
                // Close other open submenus
                const otherOpenSubmenus = document.querySelectorAll('.submenu.active');
                otherOpenSubmenus.forEach(menu => {
                    if (menu !== submenu) {
                        menu.classList.remove('active');
                        
                        const parentItem = menu.parentElement;
                        const parentChevron = parentItem.querySelector('.fa-chevron-up');
                        
                        if (parentChevron) {
                            parentChevron.classList.remove('fa-chevron-up');
                            parentChevron.classList.add('fa-chevron-down');
                        }
                    }
                });
            }
        };
        
        item.addEventListener('click', handleSubmenuClick);
        
        // Update chevron icon when screen size changes
        mediaQuery.addEventListener('change', (e) => {
            const submenu = item.parentElement.querySelector('.submenu');
            const chevron = item.querySelector('.fa-chevron-up, .fa-chevron-down');
            
            if (!e.matches && submenu.classList.contains('active')) {
                submenu.classList.remove('active');
                
                if (chevron && chevron.classList.contains('fa-chevron-up')) {
                    chevron.classList.remove('fa-chevron-up');
                    chevron.classList.add('fa-chevron-down');
                }
            }
        });
    });
}

// Sticky Navigation
function initStickyNav() {
    const mainNav = document.querySelector('.main-nav');
    if (!mainNav) return;
    
    const navTop = mainNav.offsetTop;
    
    function handleScroll() {
        if (window.scrollY >= navTop) {
            document.body.classList.add('sticky-nav');
            mainNav.classList.add('sticky');
            
            // Add padding to the body to prevent content jump
            if (!document.body.style.paddingTop) {
                document.body.style.paddingTop = mainNav.offsetHeight + 'px';
            }
        } else {
            document.body.classList.remove('sticky-nav');
            mainNav.classList.remove('sticky');
            document.body.style.paddingTop = '0';
        }
    }
    
    window.addEventListener('scroll', handleScroll);
    
    // Check on load
    handleScroll();
}

// Highlight active menu item based on current page
function highlightActiveMenuItem() {
    const currentPath = window.location.pathname;
    const menuItems = document.querySelectorAll('.nav-menu a');
    
    menuItems.forEach(item => {
        const itemPath = item.getAttribute('href');
        
        // Check if the current path matches the item path
        if (currentPath === itemPath || 
            (currentPath.includes(itemPath) && itemPath !== '/index.html' && itemPath !== '/')) {
            
            // Add active class to the menu item
            const parentLi = item.parentElement;
            parentLi.classList.add('active');
            
            // If it's a submenu item, also activate the parent menu item
            const parentSubmenu = parentLi.closest('.submenu');
            if (parentSubmenu) {
                const parentMenuItem = parentSubmenu.parentElement;
                parentMenuItem.classList.add('active');
            }
        }
    });
}

// Add sticky nav styles
const stickyNavStyles = document.createElement('style');
stickyNavStyles.textContent = `
    .main-nav.sticky {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        z-index: 1000;
        box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
        animation: slideDown 0.3s ease-in-out;
    }
    
    @keyframes slideDown {
        from {
            transform: translateY(-100%);
        }
        to {
            transform: translateY(0);
        }
    }
    
    .nav-menu > li.active > a {
        background-color: var(--secondary-light);
    }
`;
document.head.appendChild(stickyNavStyles);