/* ========================================================================== */
/* ARQUIVO JAVASCRIPT - ARSENAL DO DRAGÃO ADORMECIDO           */
/* ========================================================================== */
/* */
/* Este arquivo contém toda a lógica e interatividade da página.          */
/* O código está organizado em seções que correspondem a cada             */
/* funcionalidade implementada.                                           */
/* */
/* O evento 'DOMContentLoaded' garante que o script só será executado     */
/* após o carregamento completo de toda a estrutura HTML da página,       */
/* evitando erros de elementos não encontrados.                           */
/* */
/* ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    /* ========================================================================== */
    /* SEÇÃO 1: SELETORES DE ELEMENTOS DOM                                    */
    /* ========================================================================== */
    /* */
    /* Armazenamos todos os elementos HTML que serão manipulados em           */
    /* constantes para fácil acesso e melhor performance, evitando            */
    /* buscas repetidas no DOM (Document Object Model).                       */
    /* */
    /* ========================================================================== */

    // Elementos principais da página
    const weaponGrid = document.getElementById('weapon-grid');
    const allWeaponCards = document.querySelectorAll('.weapon-card');

    // Elementos de controle (filtros, busca, etc.)
    const filterButtons = document.querySelectorAll('.filter-btn');
    const searchInput = document.getElementById('search-input');
    const sortSelect = document.getElementById('sort-select');
    const itemCountElement = document.getElementById('item-count');

    // Botões e elementos de UI interativos
    const themeToggleButton = document.getElementById('theme-toggle');
    const backToTopButton = document.getElementById('back-to-top-btn');
    const randomItemButton = document.getElementById('random-item-btn');

    // Elementos da janela Modal
    const modal = document.getElementById('item-modal');
    const modalCloseButton = document.querySelector('.close-btn');
    const modalItemName = document.getElementById('modal-item-name');
    const modalItemDescription = document.getElementById('modal-item-description');
    const modalItemStats = document.getElementById('modal-item-stats');
    const modalItemPrice = document.getElementById('modal-item-price');

    // Elementos do cabeçalho
    const typewriterTarget = document.getElementById('typewriter-target');
    const welcomeMessageElement = document.getElementById('welcome-message');


    /* ========================================================================== */
    /* SEÇÃO 2: FUNCIONALIDADES BASEADAS NOS EXEMPLOS DE AULA                 */
    /* ========================================================================== */
    /* */
    /* Esta seção implementa as 5 funcionalidades principais baseadas no      */
    /* conteúdo apresentado no PDF "Aula 08".                                */
    /* */
    /* ========================================================================== */

    // ----- FUNCIONALIDADE 1: Janela Modal de Detalhes do Item (Exemplo de Pop-up) -----
    // Esta função abre uma janela modal com informações detalhadas quando um card de item é clicado.
    // Utiliza: document.querySelector, addEventListener, .innerHTML.
    function setupModal() {
        allWeaponCards.forEach(card => {
            card.addEventListener('click', () => {
                // 1. Coleta os dados do card clicado
                const name = card.querySelector('.weapon-name').textContent;
                const description = card.querySelector('.weapon-description').textContent;
                const statsHTML = card.querySelector('.weapon-stats').innerHTML;
                const priceHTML = card.querySelector('.weapon-price').innerHTML;
                const rarityClass = Array.from(card.classList).find(c => c.startsWith('rarity-'));

                // 2. Popula o modal com os dados coletados
                modalItemName.textContent = name;
                modalItemDescription.textContent = description;
                modalItemStats.innerHTML = statsHTML;
                modalItemPrice.innerHTML = priceHTML;
                
                // 3. Ajusta a cor da borda do modal para combinar com a raridade
                const rarityColor = window.getComputedStyle(card.querySelector('h2')).color;
                modal.querySelector('.modal-content').style.borderColor = rarityColor;

                // 4. Exibe o modal
                modal.style.display = 'block';
            });
        });

        // Evento para fechar o modal clicando no botão 'X'
        modalCloseButton.addEventListener('click', () => {
            modal.style.display = 'none';
        });

        // Evento para fechar o modal clicando fora dele (na área escura)
        window.addEventListener('click', (event) => {
            if (event.target === modal) {
                modal.style.display = 'none';
            }
        });
    }


    // ----- FUNCIONALIDADE 2: Alternador de Tema (Dark/Light Mode) -----
    // Esta função alterna entre um tema escuro (padrão) e um tema claro.
    // Utiliza: document.body.classList.toggle, addEventListener, localStorage.
    function setupThemeToggle() {
        // Verifica se há uma preferência de tema salva no armazenamento local do navegador
        if (localStorage.getItem('theme') === 'light') {
            document.body.classList.add('light-mode');
        }
        
        themeToggleButton.addEventListener('click', () => {
            // Adiciona ou remove a classe 'light-mode' do body
            document.body.classList.toggle('light-mode');

            // Salva a preferência do usuário no localStorage para visitas futuras
            if (document.body.classList.contains('light-mode')) {
                localStorage.setItem('theme', 'light');
            } else {
                localStorage.setItem('theme', 'dark');
            }
        });
    }

    // ----- FUNCIONALIDADE 3: Botão "Voltar ao Topo" -----
    // Exibe um botão que, ao ser clicado, rola a página suavemente para o topo.
    // Utiliza: window.addEventListener('scroll'), window.scrollTo.
    function setupBackToTopButton() {
        window.addEventListener('scroll', () => {
            // Mostra o botão se o usuário rolou mais de 300 pixels para baixo
            if (window.scrollY > 300) {
                backToTopButton.style.display = 'block';
                // Adiciona a classe 'show' para um efeito de fade-in suave
                setTimeout(() => backToTopButton.classList.add('show'), 10);
            } else {
                backToTopButton.classList.remove('show');
                // Esconde o botão após a transição de fade-out
                setTimeout(() => backToTopButton.style.display = 'none', 400);
            }
        });

        backToTopButton.addEventListener('click', () => {
            // Rola a página para o topo com uma animação suave
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // ----- FUNCIONALIDADE 4: Efeito de Digitação (Typewriter) no Subtítulo -----
    // Cria um efeito de digitação para o slogan no cabeçalho.
    // Utiliza: setTimeout, textContent.
    function setupTypewriterEffect() {
        const text = typewriterTarget.textContent;
        typewriterTarget.textContent = ''; // Limpa o texto original
        let i = 0;

        function type() {
            if (i < text.length) {
                typewriterTarget.textContent += text.charAt(i);
                i++;
                setTimeout(type, 50); // Velocidade de digitação (50ms)
            }
        }
        type(); // Inicia o efeito
    }

    // ----- FUNCIONALIDADE 5: Mensagem de Boas-Vindas com Prompt -----
    // Pergunta o nome do aventureiro e exibe uma mensagem personalizada.
    // Utiliza: prompt, textContent.
    function setupWelcomeMessage() {
        // Verifica se o nome já foi salvo na sessão atual para não perguntar novamente
        if (!sessionStorage.getItem('adventurerName')) {
            const adventurerName = prompt("Saudações, nobre aventureiro! Qual é o seu nome?");
            if (adventurerName && adventurerName.trim() !== '') {
                sessionStorage.setItem('adventurerName', adventurerName);
                welcomeMessageElement.textContent = `Bem-vindo(a), ${adventurerName}!`;
            } else {
                 welcomeMessageElement.textContent = `Bem-vindo(a), Viajante!`;
            }
        } else {
             welcomeMessageElement.textContent = `Bem-vindo(a) de volta, ${sessionStorage.getItem('adventurerName')}!`;
        }
    }


    /* ========================================================================== */
    /* SEÇÃO 3: FUNCIONALIDADES EXTRAS                                        */
    /* ========================================================================== */
    /* */
    /* Esta seção implementa 5 funcionalidades adicionais para enriquecer a   */
    /* experiência do usuário na página.                                    */
    /* */
    /* ========================================================================== */

    // ----- FUNCIONALIDADE 6, 7 e 8: Filtro por Raridade, Busca por Nome e Contagem de Itens -----
    // Uma função central que filtra os itens com base na raridade selecionada e no texto digitado.
    // Também atualiza a contagem de itens exibidos.
    // Utiliza: addEventListener('input'), forEach, classList, .includes().
    function setupFiltersAndSearch() {
        let currentRarityFilter = 'all';
        
        // Adiciona evento de clique para os botões de filtro
        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                // Remove a classe 'active' de todos os botões
                filterButtons.forEach(btn => btn.classList.remove('active'));
                // Adiciona a classe 'active' ao botão clicado
                button.classList.add('active');
                // Atualiza o filtro de raridade atual
                currentRarityFilter = button.dataset.rarity;
                // Aplica os filtros
                applyFilters();
            });
        });

        // Adiciona evento de digitação para o campo de busca
        searchInput.addEventListener('input', applyFilters);

        function applyFilters() {
            const searchTerm = searchInput.value.toLowerCase();
            let visibleItemCount = 0;

            allWeaponCards.forEach(card => {
                const cardName = card.querySelector('.weapon-name').textContent.toLowerCase();
                const cardRarityClass = Array.from(card.classList).find(c => c.startsWith('rarity-'));
                const cardRarity = cardRarityClass ? cardRarityClass.replace('rarity-', '') : '';

                // Condição 1: Verifica o filtro de raridade
                const rarityMatch = currentRarityFilter === 'all' || cardRarity === currentRarityFilter;
                
                // Condição 2: Verifica o termo de busca
                const searchMatch = cardName.includes(searchTerm);

                // Se ambas as condições forem verdadeiras, o item é exibido
                if (rarityMatch && searchMatch) {
                    card.classList.remove('hidden');
                    visibleItemCount++;
                } else {
                    card.classList.add('hidden');
                }
            });

            // Atualiza a contagem de itens visíveis
            itemCountElement.textContent = `Exibindo ${visibleItemCount} de ${allWeaponCards.length} itens.`;
        }
    }


    // ----- FUNCIONALIDADE 9: Botão "Item Surpresa" (Item Aleatório) -----
    // Destaca um item aleatório entre os que estão visíveis na tela.
    // Utiliza: Math.random(), Math.floor(), scrollIntoView.
    function setupRandomItemButton() {
        randomItemButton.addEventListener('click', () => {
            // Remove o destaque de qualquer item anteriormente destacado
            const currentlyHighlighted = document.querySelector('.weapon-card.highlight');
            if (currentlyHighlighted) {
                currentlyHighlighted.classList.remove('highlight');
            }

            // Filtra para pegar apenas os itens que estão atualmente visíveis
            const visibleCards = Array.from(allWeaponCards).filter(card => !card.classList.contains('hidden'));

            if (visibleCards.length > 0) {
                // Seleciona um índice aleatório
                const randomIndex = Math.floor(Math.random() * visibleCards.length);
                const randomCard = visibleCards[randomIndex];
                
                // Adiciona a classe de destaque e rola a tela até o item
                randomCard.classList.add('highlight');
                randomCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
            } else {
                alert("Nenhum item para destacar! Tente limpar os filtros.");
            }
        });
    }


    // ----- FUNCIONALIDADE 10: Ordenação de Itens -----
    // Reorganiza os cards na tela com base na opção selecionada (preço ou nome).
    // Utiliza: addEventListener('change'), Array.sort(), parentNode.appendChild.
    function setupSorting() {
        sortSelect.addEventListener('change', (event) => {
            const sortValue = event.target.value;
            if (sortValue === 'default') return;

            // Converte a NodeList de cards em um Array para poder usar o método .sort()
            const cardsArray = Array.from(allWeaponCards);

            cardsArray.sort((a, b) => {
                const nameA = a.querySelector('.weapon-name').textContent.trim();
                const nameB = b.querySelector('.weapon-name').textContent.trim();
                
                const priceA_text = a.querySelector('.weapon-price span').textContent.replace(/[^0-9]/g, '');
                const priceB_text = b.querySelector('.weapon-price span').textContent.replace(/[^0-9]/g, '');
                
                const priceA = priceA_text ? parseInt(priceA_text, 10) : 0;
                const priceB = priceB_text ? parseInt(priceB_text, 10) : 0;
                
                switch (sortValue) {
                    case 'price-asc':
                        return priceA - priceB;
                    case 'price-desc':
                        return priceB - priceA;
                    case 'name-asc':
                        return nameA.localeCompare(nameB);
                    case 'name-desc':
                        return nameB.localeCompare(nameA);
                    default:
                        return 0;
                }
            });

            // Reinsere os cards ordenados no container principal
            cardsArray.forEach(card => weaponGrid.appendChild(card));
        });
    }


    /* ========================================================================== */
    /* SEÇÃO 4: INICIALIZAÇÃO DE TODAS AS FUNCIONALIDADES                     */
    /* ========================================================================== */
    /* */
    /* Chama todas as funções de setup para ativar as funcionalidades na      */
    /* página assim que o DOM estiver pronto.                               */
    /* */
    /* ========================================================================== */

    setupModal();
    setupThemeToggle();
    setupBackToTopButton();
    setupTypewriterEffect();
    setupWelcomeMessage();
    setupFiltersAndSearch();
    setupRandomItemButton();
    setupSorting();

});
