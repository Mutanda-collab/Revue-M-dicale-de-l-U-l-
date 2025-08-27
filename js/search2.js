
document.addEventListener('DOMContentLoaded', function () {
    // Liste des pages à rechercher dedans
    const searchablePages = [
        'articles/antipaludeen-artemisinine.html',
        'articles/maladies-cardiovasculaires.html',
        'articles/vaccination-mortalite.html',
        'articles/diaphragm-pannus.html',
        'volumes.html',
        'publications.html',
        'soumission.html',
        'index.html',
        'auteurs.html'
    ];

    window.performSearch = function (query) {
        const results = [];
        const loweredQuery = query.toLowerCase();

        const fetches = searchablePages.map(url => {
            return fetch(url)
                .then(res => res.text())
                .then(html => {
                    if (html.toLowerCase().includes(loweredQuery)) {
                        const excerptStart = html.toLowerCase().indexOf(loweredQuery);
                        const excerpt = html.substring(excerptStart - 50, excerptStart + 150);

                        results.push({
                            title: `Résultat trouvé dans ${url}`,
                            type: "Page HTML",
                            authors: "",
                            tags: [],
                            excerpt: `...${excerpt}...`,
                            url: url
                        });
                    }
                })
                .catch(err => console.error("Erreur de lecture de", url, err));
        });

        return Promise.all(fetches).then(() => results);
    };
});
