// Main JavaScript file for Revue Médicale de l'Uélé

// Document ready function
document.addEventListener('DOMContentLoaded', function() {
    console.log('RMU Website Loaded');
    
    // Initialize all components
    initTabSwitcher();
    initQuizForm();
});

// Tab Switcher for Supplements
function initTabSwitcher() {
    const tabs = document.querySelectorAll('.tab');
    if (!tabs.length) return;
    
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const tabId = tab.dataset.tab;
            
            // Remove active class from all tabs and content
            document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
            document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
            
            // Add active class to clicked tab and its content
            tab.classList.add('active');
            document.getElementById(`${tabId}-tab`).classList.add('active');
        });
    });
}

// Quiz Form Handler
function initQuizForm() {
    const quizForm = document.getElementById('quiz-form');
    if (!quizForm) return;
    
    quizForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const selectedOption = document.querySelector('input[name="diagnosis"]:checked');
        if (!selectedOption) {
            alert('Veuillez sélectionner une réponse.');
            return;
        }
        
        const result = document.createElement('div');
        result.className = 'quiz-result';
        
        // Check if the answer is correct (option2 is the correct one in this example)
        if (selectedOption.value === 'option2') {
            result.innerHTML = `
                <div class="correct-answer">
                    <i class="fas fa-check-circle"></i> Correct! C'est bien une hernie discale L4-L5.
                </div>
                <p>Les signes caractéristiques sont visibles sur l'IRM. <a href="#" class="read-more">Lire plus sur ce diagnostic</a></p>
            `;
            result.classList.add('correct');
        } else {
            result.innerHTML = `
                <div class="incorrect-answer">
                    <i class="fas fa-times-circle"></i> Incorrect. La bonne réponse est: Hernie discale L4-L5.
                </div>
                <p>Les signes caractéristiques sont visibles sur l'IRM. <a href="#" class="read-more">Lire plus sur ce diagnostic</a></p>
            `;
            result.classList.add('incorrect');
        }
        
        // Remove any existing result
        const existingResult = document.querySelector('.quiz-result');
        if (existingResult) {
            existingResult.remove();
        }
        
        // Append result after quiz form
        quizForm.after(result);
        
        // Scroll to the result
        result.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
}

// Newsletter Form Submission
document.addEventListener('DOMContentLoaded', function() {
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const emailInput = this.querySelector('input[type="email"]');
            const email = emailInput.value.trim();
            
            if (!email) {
                alert('Veuillez entrer une adresse email valide.');
                return;
            }
            
            // Here would be the AJAX call to submit to backend
            console.log('Newsletter subscription for:', email);
            
            // Show success message
            const successMsg = document.createElement('p');
            successMsg.textContent = 'Merci pour votre inscription!';
            successMsg.className = 'success-message';
            successMsg.style.color = 'var(--success)';
            successMsg.style.fontWeight = 'bold';
            
            // Replace the form with success message
            const formParent = newsletterForm.parentNode;
            formParent.replaceChild(successMsg, newsletterForm);
            
            // After 3 seconds, restore the form
            setTimeout(() => {
                emailInput.value = '';
                formParent.replaceChild(newsletterForm, successMsg);
            }, 3000);
        });
    }
});

// Search Form Handler
document.addEventListener('DOMContentLoaded', function() {
    const searchForm = document.getElementById('search-form');
    if (searchForm) {
        searchForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const searchInput = this.querySelector('input[name="search"]');
            const searchTerm = searchInput.value.trim();
            
            if (!searchTerm) {
                alert('Veuillez entrer un terme de recherche.');
                return;
            }
            
            // In a real implementation, this would redirect to a search results page
            console.log('Searching for:', searchTerm);
            
            // For demonstration, simulate a search results page
            window.location.href = `search-results.html?q=${encodeURIComponent(searchTerm)}`;
        });
    }
    
    // Mobile search icon click
    const searchIconMobile = document.querySelector('.search-icon-mobile');
    if (searchIconMobile) {
        searchIconMobile.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Toggle a mobile search overlay
            const searchOverlay = document.createElement('div');
            searchOverlay.className = 'search-overlay';
            searchOverlay.innerHTML = `
                <div class="search-overlay-content">
                    <form id="mobile-search-form">
                        <input type="text" placeholder="Rechercher..." name="search">
                        <button type="submit">Rechercher</button>
                    </form>
                    <button class="close-search"><i class="fas fa-times"></i></button>
                </div>
            `;
            
            document.body.appendChild(searchOverlay);
            document.body.style.overflow = 'hidden';
            
            // Focus on search input
            setTimeout(() => {
                const mobileSearchInput = document.querySelector('#mobile-search-form input');
                if (mobileSearchInput) mobileSearchInput.focus();
            }, 100);
            
            // Handle close button
            const closeBtn = document.querySelector('.close-search');
            if (closeBtn) {
                closeBtn.addEventListener('click', function() {
                    document.body.removeChild(searchOverlay);
                    document.body.style.overflow = '';
                });
            }
            
            // Handle mobile search form
            const mobileSearchForm = document.getElementById('mobile-search-form');
            if (mobileSearchForm) {
                mobileSearchForm.addEventListener('submit', function(e) {
                    e.preventDefault();
                    
                    const mobileSearchInput = this.querySelector('input[name="search"]');
                    const searchTerm = mobileSearchInput.value.trim();
                    
                    if (!searchTerm) {
                        alert('Veuillez entrer un terme de recherche.');
                        return;
                    }
                    
                    // Redirect to search results
                    window.location.href = `search-results.html?q=${encodeURIComponent(searchTerm)}`;
                });
            }
        });
    }
});

// Add style for mobile search overlay
const searchOverlayStyle = document.createElement('style');
searchOverlayStyle.textContent = `
    .search-overlay {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background-color: rgba(0, 0, 0, 0.9);
        z-index: 1000;
        display: flex;
        align-items: center;
        justify-content: center;
    }
    
    .search-overlay-content {
        width: 90%;
        max-width: 500px;
        padding: 20px;
        background-color: white;
        border-radius: 8px;
        position: relative;
    }
    
    #mobile-search-form {
        display: flex;
        gap: 10px;
    }
    
    #mobile-search-form input {
        flex: 1;
        padding: 10px;
        border: 1px solid #ccc;
        border-radius: 4px;
    }
    
    #mobile-search-form button {
        background-color: var(--primary);
        color: white;
        border: none;
        padding: 10px 15px;
        border-radius: 4px;
        cursor: pointer;
    }
    
    .close-search {
        position: absolute;
        top: -40px;
        right: 0;
        background: none;
        border: none;
        color: white;
        font-size: 24px;
        cursor: pointer;
    }
`;
document.head.appendChild(searchOverlayStyle);