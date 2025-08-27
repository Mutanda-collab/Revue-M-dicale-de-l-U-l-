
document.addEventListener('DOMContentLoaded', function() {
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

    document.title = `Résultats pour "${query}" - RMU`;

    const searchInput = document.querySelector('#search-form input[name="search"]');
    if (searchInput) {
        searchInput.value = query;
    }

    document.getElementById('search-query').textContent = `"${query}"`;

    window.performSearch(query).then(results => {
        document.getElementById('results-count').textContent = results.length;
        const resultsContainer = document.getElementById('search-results');
        resultsContainer.innerHTML = '';

        if (results.length === 0) {
            resultsContainer.innerHTML = `
                <div class="no-results">
                    <p>Aucun résultat trouvé pour votre recherche.</p>
                </div>
            `;
        } else {
            results.forEach(result => {
                const resultElement = document.createElement('article');
                resultElement.className = 'search-result';
                resultElement.innerHTML = `
                    <h3 class="result-title">
                        <a href="${result.url}">${result.title}</a>
                        <span class="result-type">${result.type}</span>
                    </h3>
                    <p class="result-excerpt">${result.excerpt}</p>
                `;
                resultsContainer.appendChild(resultElement);
            });
        }
    });
});
