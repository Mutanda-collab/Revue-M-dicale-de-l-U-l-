// Script to handle search results page
document.addEventListener('DOMContentLoaded', function() {
    // Get query parameter
    const params = new URLSearchParams(window.location.search);
    const query = params.get('q');
    
    if (!query) {
        document.getElementById('search-query').textContent = "[aucun terme de recherche]";
        document.getElementById('results-count').textContent = "0";
        document.getElementById('search-results').innerHTML = `
            <div class="no-results">
                <p>Aucun terme de recherche spécifié. Veuillez effectuer une nouvelle recherche.</p>
            </div>
        `;
        return;
    }
    
    // Update page title
    document.title = `Résultats pour "${query}" - RMU`;
    
    // Update search input with current query
    const searchInput = document.querySelector('#search-form input[name="search"]');
    if (searchInput) {
        searchInput.value = query;
    }
    
    // Update query display
    document.getElementById('search-query').textContent = `"${query}"`;
    
    // Simulate search results based on the query
    // In a real implementation, this would fetch results from a server
    setTimeout(() => {
        // Get search results from the main search module
        const results = window.performSearch(query);
        
        // Update results count
        document.getElementById('results-count').textContent = results.length;
        
        // Display results
        const resultsContainer = document.getElementById('search-results');
        
        if (results.length === 0) {
            resultsContainer.innerHTML = `
                <div class="no-results">
                    <p>Aucun résultat trouvé pour votre recherche. Veuillez essayer avec d'autres termes.</p>
                    <p>Suggestions:</p>
                    <ul>
                        <li>Vérifiez l'orthographe des mots-clés</li>
                        <li>Essayez des termes plus généraux</li>
                        <li>Essayez des mots-clés différents</li>
                    </ul>
                </div>
            `;
        } else {
            resultsContainer.innerHTML = '';
            
            results.forEach(result => {
                const resultElement = document.createElement('article');
                resultElement.className = 'search-result';
                
                // Build tags HTML
                let tagsHtml = '';
                if (result.tags && result.tags.length) {
                    tagsHtml = `
                        <div class="result-tags">
                            ${result.tags.map(tag => `<span class="tag-small">${tag}</span>`).join('')}
                        </div>
                    `;
                }
                
                resultElement.innerHTML = `
                    <h3 class="result-title">
                        <a href="${result.url}">${result.title}</a>
                        <span class="result-type">(${result.type})</span>
                    </h3>
                    ${result.authors ? `<p class="result-authors">${result.authors}</p>` : ''}
                    <p class="result-excerpt">${result.excerpt}</p>
                    ${tagsHtml}
                `;
                
                resultsContainer.appendChild(resultElement);
            });
        }
    }, 500); // Simulate loading delay
});