// Search functionality for Revue Médicale de l'Uélé

document.addEventListener('DOMContentLoaded', function() {
    // Create a simulated search database
    const searchData = [
        {
            title: "Évaluation de l'efficacité du traitement antipaludéen à base d'artémisinine",
            type: "Article original",
            authors: "Dr. Jean Mukendi, Dr. Marie Lomboto",
            tags: ["Paludisme", "Artémisinine", "Infectiologie"],
            excerpt: "Cette étude évalue l'efficacité du traitement antipaludéen à base d'artémisinine dans la région de l'Uele...",
            url: "articles/antipaludeen-artemisinine.html"
        },
        {
            title: "Aspects épidémiologiques et histopathologiques des tumeurs du système nerveux central aux cliniques universitaires de Kinshasa",
            type: "Article original",
            authors: "Dr. Boo Mutanda, Dr. Marie Lomboto",
            tags: ["Tumeur", "Glioblastome", ""],
            excerpt: "Cette étude évalue l'efficacité du traitement antipaludéen à base d'artémisinine dans la région de l'Uele...",
            url: "articles/antipaludeen-artemisinine.html"
        },
        {
            title: "Prévalence des maladies cardiovasculaires chez les adultes en milieu urbain et rural en RDC",
            type: "Editorial",
            authors: "Dr. Paul Kabongo, Dr. Claude Mafuta",
            tags: ["Cardiologie", "Épidémiologie"],
            excerpt: "Étude comparative entre milieux urbain et rural concernant la prévalence des maladies cardiovasculaires...",
            url: "articles/maladies-cardiovasculaires.html"
        },
        {
            title: "Impact des programmes de vaccination sur la mortalité infantile dans la province du Haut-Uele",
            type: "Article original",
            authors: "Dr. Dieudonné Mutanda, Dr. Robert Lusamba",
            tags: ["Vaccination", "Pédiatrie", "Mortalité infantile"],
            excerpt: "Analyse de l'impact des vaccins sur la mortalité infantile entre 2018–2022 dans la province du Haut-Uele...",
            url: "articles/vaccination-mortalite.html"
        },
        {
            title: "A particular appearance of a diaphragm pannus completely masking a mechanical mitral valve",
            type: "Case report",
            authors: "Yassine Morjane, Manal Msirdi, Zakaria Bazid",
            tags: ["Cardiology", "Mitral valve", "Surgery"],
            excerpt: "This case report describes a rare presentation of diaphragm pannus masking a mechanical mitral valve...",
            url: "articles/diaphragm-pannus.html"
        },
        {
            title: "Unusual clinical presentations in aquaporin-4 antibody-positive patient",
            type: "Case report",
            authors: "Hajar Oualmam, Mohamed Chraa",
            tags: ["Neurology", "Aquaporin-4", "Antibody"],
            excerpt: "This case report presents unusual clinical manifestations in a patient positive for aquaporin-4 antibodies...",
            url: "articles/aquaporin-4.html"
        },
        {
            title: "Assessment of maternal and neonatal outcomes in Northeast Mexico",
            type: "Research",
            authors: "Juana María Martínez, Eduardo Fernández",
            tags: ["Maternal health", "Neonatal", "Mexico"],
            excerpt: "This research evaluates maternal and neonatal outcomes in healthcare facilities in Northeast Mexico...",
            url: "articles/maternal-outcomes.html"
        },
        {
            title: "Risk factors associated with suicide attempts among adolescents in eastern DRC",
            type: "Research",
            authors: "Olivier Mutombo, Claire Lukusa",
            tags: ["Mental health", "Suicide", "Adolescents", "DRC"],
            excerpt: "This study identifies risk factors associated with suicide attempts among adolescents in eastern DRC...",
            url: "articles/risk-factors.html"
        },
        {
            title: "Epidemiological and clinical pattern of Mpox cases: a multi-country report",
            type: "Research",
            authors: "Denise Lokombe, Eric Matondo",
            tags: ["Mpox", "Epidemiology", "Africa"],
            excerpt: "A multi-country report analyzing the epidemiological and clinical patterns of Mpox cases across African nations...",
            url: "articles/mpox-epidemiology.html"
        },
        {
            title: "Current challenges in diabetes management in resource-limited settings",
            type: "Review",
            authors: "Emmanuel Nkoko, Sylvie Mobutu",
            tags: ["Diabetes", "Resource-limited", "Management"],
            excerpt: "A comprehensive review of challenges facing diabetes management in resource-limited settings in Africa...",
            url: "articles/diabetes-management.html"
        },
        {
            title: "Instructions aux auteurs",
            type: "Page",
            tags: ["Authors", "Guidelines", "Submission"],
            excerpt: "Guide complet pour les auteurs souhaitant soumettre un article à la Revue Médicale de l'Uélé...",
            url: "auteurs.html#instructions"
        }
    ];

    // Simulate search functionality
    function performSearch(query) {
        query = query.toLowerCase();
        
        return searchData.filter(item => {
            // Check if query matches title, authors, tags, or excerpt
            const titleMatch = item.title.toLowerCase().includes(query);
            const authorsMatch = item.authors?.toLowerCase().includes(query);
            const excerptMatch = item.excerpt.toLowerCase().includes(query);
            const typeMatch = item.type.toLowerCase().includes(query);
            
            const tagMatches = item.tags.some(tag => tag.toLowerCase().includes(query));
            
            return titleMatch || authorsMatch || excerptMatch || typeMatch || tagMatches;
        });
    }

    // Create search results page dynamically
    function createSearchResultsPage() {
        // Check if we're on the search results page
        if (!window.location.href.includes('search-results.html')) return;
        
        // Get query parameter
        const params = new URLSearchParams(window.location.search);
        const query = params.get('q');
        
        if (!query) {
            document.title = 'Recherche - RMU';
            return;
        }
        
        // Update page title
        document.title = `Résultats pour "${query}" - RMU`;
        
        // Get results container
        const resultsContainer = document.getElementById('search-results');
        if (!resultsContainer) return;
        
        // Perform search
        const results = performSearch(query);
        
        // Update results count
        const countElement = document.getElementById('results-count');
        if (countElement) {
            countElement.textContent = results.length;
        }
        
        // Update query display
        const queryElement = document.getElementById('search-query');
        if (queryElement) {
            queryElement.textContent = `"${query}"`;
        }
        
        // Display results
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
    }

    // Call this function when the page loads
    createSearchResultsPage();

    // Create a search results page template if it doesn't exist
    function createSearchResultsPageTemplate() {
        // This function simulates creating a search-results.html page
        // In a real implementation, this would be a separate HTML file
        
        console.log('Search results page template would be created here.');
        
        // The template would include:
        // - Header with search form
        // - Main content area with:
        //   - Search query display
        //   - Results count
        //   - Results container
        // - Sidebar with filters
        
        // For demonstration, we'll use JavaScript to redirect
        // and generate the results dynamically
    }
});