document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('cards-container');
    const searchInput = document.getElementById('search-input');
    let allData = [];

    const renderCards = (data) => {
        container.innerHTML = '';
        data.forEach(item => {
            const card = document.createElement('div');
            card.className = 'card';
            card.dataset.name = item.nome.toLowerCase(); // Para facilitar a busca

            const tagsHtml = item.tags.map(tag => `<span class="tag">${tag}</span>`).join('');
            const topGamesHtml = item.top_games.map(game => `<li>${game}</li>`).join('');

            card.innerHTML = `
                <h2 class="card-title">${item.nome}</h2>
                <p class="card-description">${item.descricao}</p>                
                <p class="card-history">${item.historia}</p>
                <div class="card-top-games">
                    <h3 class="card-top-games-title">Top 3 Jogos:</h3>
                    <ul>${topGamesHtml}</ul>
                </div>
                <div class="card-footer">
                    <span>Lançamento: ${item.data_criacao}</span>
                </div>
                <div class="card-tags">
                    ${tagsHtml}
                </div>
                <div class="card-more-info">
                    <p class="card-more-info-title">saiba mais</p>
                    <a href="${item.link_oficial}" target="_blank" class="card-link">Página Oficial</a>
                </div>
            `;
            container.appendChild(card);
        });
    };

    fetch('data.json')
        .then(response => {
            if (!response.ok) throw new Error('Erro ao carregar o arquivo data.json');
            return response.json();
        })
        .then(data => {
            allData = data;
            renderCards(allData);
        })
        .catch(error => {
            console.error('Houve um problema com a operação fetch:', error);
            container.innerHTML = `<p style="color: #E60012;">Não foi possível carregar os dados dos consoles. Tente novamente mais tarde.</p>`;
        });

    searchInput.addEventListener('input', () => {
        const searchTerm = searchInput.value.toLowerCase();

        if (searchTerm === '') {
            renderCards(allData); // Se a busca estiver vazia, mostra todos
            return;
        }

        const foundConsole = allData.find(c => c.nome.toLowerCase().includes(searchTerm));

        if (foundConsole) {
            renderCards([foundConsole]); // Renderiza apenas o card encontrado
            const cardElement = container.querySelector('.card');
            if (cardElement) {
                // Revela a descrição curta e a história
                cardElement.querySelector('.card-description').style.display = 'block';
                cardElement.querySelector('.card-history').style.display = 'block';
            }
        } else {
            container.innerHTML = `<p style="color: #FFCC00;">Nenhum console encontrado.</p>`;
        }
    });
});