document.addEventListener('DOMContentLoaded', function() {
    const allProducts = JSON.parse(sessionStorage.getItem('allProducts')) || [];
    let displayedProducts = [...allProducts];

    const productsGrid = document.getElementById('productsGrid');
    const sectionHeading = document.getElementById('sectionHeading');
    const pageTitle = document.getElementById('pageTitle');
    const noProductsMessage = document.getElementById('noProductsMessage');

    const filterTypeSelect = document.getElementById('filterType');
    const filterTeamSelect = document.getElementById('filterTeam');
    const sortOrderSelect = document.getElementById('sortOrder');

    const filterTypeLabel = document.getElementById('filterTypeLabel');
    const filterTeamLabel = document.getElementById('filterTeamLabel');

    const urlParams = new URLSearchParams(window.location.search);
    const categoryParam = urlParams.get('category');
    const typeParam = urlParams.get('type');
    const teamParam = urlParams.get('team');
    const searchParam = urlParams.get('search');

    function createProductCard(product) {
        const card = document.createElement('div');
        card.classList.add('product-card');
        card.setAttribute('data-id', product.id);

        let priceHtml = `<p class="current-price">${product.price}</p>`;
        if (product.mrp) {
            priceHtml += `<p class="mrp">${product.mrp}</p>`;
        }
        if (product.discount) {
            priceHtml += `<p class="discount">${product.discount}</p>`;
        }

        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <div class="product-info">
                <h3>${product.name}</h3>
                <div class="product-price">
                    ${priceHtml}
                </div>
                <div class="product-rating">
                    <span class="score">${product.score}</span>
                    <span class="reviews">${product.reviews}</span>
                </div>
            </div>
        `;

        card.addEventListener('click', () => {
            window.location.href = `productpage.html?id=${product.id}`;
        });

        return card;
    }

    function renderProducts(productsToRender) {
        productsGrid.innerHTML = '';
        if (productsToRender.length === 0) {
            noProductsMessage.style.display = 'block';
            return;
        } else {
            noProductsMessage.style.display = 'none';
        }

        productsToRender.forEach(product => {
            const card = createProductCard(product);
            productsGrid.appendChild(card);
        });
    }

    function applyFiltersAndSort() {
        let filteredProducts = [...allProducts];

        if (searchParam) {
            const query = decodeURIComponent(searchParam).toLowerCase();
            filteredProducts = filteredProducts.filter(product =>
                product.name.toLowerCase().includes(query) ||
                (product.description && product.description.toLowerCase().includes(query))
            );
        } else if (categoryParam) {
            filteredProducts = filteredProducts.filter(p => p.category === categoryParam);

            if (typeParam) {
                filteredProducts = filteredProducts.filter(p => p.type === typeParam);
            }
            if (teamParam) {
                filteredProducts = filteredProducts.filter(p => p.team === teamParam);
            }
        }

        const selectedFilterType = filterTypeSelect ? filterTypeSelect.value : 'all';
        if (selectedFilterType !== 'all') {
            filteredProducts = filteredProducts.filter(p => p.type === selectedFilterType);
        }

        const selectedFilterTeam = filterTeamSelect ? filterTeamSelect.value : 'all';
        if (selectedFilterTeam !== 'all') {
            filteredProducts = filteredProducts.filter(p => p.team === selectedFilterTeam);
        }

        const sortOrder = sortOrderSelect.value;
        if (sortOrder !== 'default') {
            filteredProducts.sort((a, b) => {
                const priceA = parseFloat(a.price.replace('₹', '')) || 0;
                const priceB = parseFloat(b.price.replace('₹', '')) || 0;

                if (sortOrder === 'asc') {
                    return priceA - priceB;
                } else {
                    return priceB - priceA;
                }
            });
        }

        displayedProducts = filteredProducts;
        renderProducts(displayedProducts);
    }

    function populateFilterOptions() {
        const uniqueTypes = new Set();
        const uniqueTeams = new Set();

        const productsForCurrentCategory = categoryParam ?
            allProducts.filter(p => p.category === categoryParam) :
            allProducts;

        productsForCurrentCategory.forEach(product => {
            if (product.type) uniqueTypes.add(product.type);
            if (product.team) uniqueTeams.add(product.team);
        });

        if (filterTypeSelect) {
            filterTypeSelect.innerHTML = '<option value="all">All Types</option>';
            Array.from(uniqueTypes).sort().forEach(type => {
                const option = document.createElement('option');
                option.value = type;
                option.textContent = type;
                filterTypeSelect.appendChild(option);
            });
            if (typeParam) {
                filterTypeSelect.value = typeParam;
            }
        }

        if (filterTeamSelect) {
            filterTeamSelect.innerHTML = '<option value="all">All Teams</option>';
            Array.from(uniqueTeams).sort().forEach(team => {
                const option = document.createElement('option');
                option.value = team;
                option.textContent = team;
                filterTeamSelect.appendChild(option);
            });
            if (teamParam) {
                filterTeamSelect.value = teamParam;
            }
        }

        if (filterTypeSelect && uniqueTypes.size > 0) {
            filterTypeSelect.style.display = 'inline-block';
            if (filterTypeLabel) filterTypeLabel.style.display = 'inline';
        } else if (filterTypeSelect) {
            filterTypeSelect.style.display = 'none';
            if (filterTypeLabel) filterTypeLabel.style.display = 'none';
        }

        if (filterTeamSelect && uniqueTeams.size > 0) {
            filterTeamSelect.style.display = 'inline-block';
            if (filterTeamLabel) filterTeamLabel.style.display = 'inline';
        } else if (filterTeamSelect) {
            filterTeamSelect.style.display = 'none';
            if (filterTeamLabel) filterTeamLabel.style.display = 'none';
        }

        const filterStateSelect = document.getElementById('filterState');
        const filterReligionSelect = document.getElementById('filterReligion');
        const filterStateLabel = document.getElementById('filterStateLabel');
        const filterReligionLabel = document.getElementById('filterReligionLabel');

        if (filterStateSelect) filterStateSelect.style.display = 'none';
        if (filterStateLabel) filterStateLabel.style.display = 'none';
        if (filterReligionSelect) filterReligionSelect.style.display = 'none';
        if (filterReligionLabel) filterReligionLabel.style.display = 'none';
    }

    function setPageContext() {
        let headingText = 'All Products';
        let pageTitleText = 'Our Products';

        if (searchParam) {
            const query = decodeURIComponent(searchParam);
            headingText = `Search Results for "${query}"`;
            pageTitleText = `Search: ${query}`;
        } else if (categoryParam) {
            headingText = categoryParam.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');

            if (typeParam) {
                headingText = `${typeParam}`;
            } else if (teamParam) {
                headingText = `${teamParam}`;
            }

            pageTitleText = headingText;
        }

        sectionHeading.textContent = headingText;
        document.title = `${pageTitleText} - Football Fanatics`;
    }

    if (filterTypeSelect) {
        filterTypeSelect.addEventListener('change', applyFiltersAndSort);
    }
    if (filterTeamSelect) {
        filterTeamSelect.addEventListener('change', applyFiltersAndSort);
    }
    if (sortOrderSelect) {
        sortOrderSelect.addEventListener('change', applyFiltersAndSort);
    }

    setPageContext();
    populateFilterOptions();
    applyFiltersAndSort();

    const productsListSearchInput = document.getElementById('productsListSearchInput');
    const productsListSearchButton = document.getElementById('productsListSearchButton');

    if (productsListSearchInput && productsListSearchButton) {
        productsListSearchButton.addEventListener('click', function() {
            const query = productsListSearchInput.value.toLowerCase().trim();
            if (query) {
                window.location.href = `productslist.html?search=${encodeURIComponent(query)}`;
            } else {
                showMessage('Please enter a search term.', 'warning');
            }
        });
        productsListSearchInput.addEventListener('keypress', function(event) {
            if (event.key === 'Enter') {
                const query = productsListSearchInput.value.toLowerCase().trim();
                if (query) {
                    window.location.href = `productslist.html?search=${encodeURIComponent(query)}`;
                } else {
                    showMessage('Please enter a search term.', 'warning');
                }
            }
        });
    }

    const allOptionsButton = document.getElementById('all-options');
    const myMenuBar = document.getElementById('myMenuBar');
    const closeMenuBarButton = document.getElementById('closeMenuBar');
    const hasDropdowns = document.querySelectorAll('.has-dropdown');

    if (allOptionsButton) {
        allOptionsButton.addEventListener('click', function() {
            if (myMenuBar) {
                myMenuBar.classList.add('open');
            }
        });
    }

    if (closeMenuBarButton) {
        closeMenuBarButton.addEventListener('click', function() {
            if (myMenuBar) {
                myMenuBar.classList.remove('open');
                hasDropdowns.forEach(dropdown => {
                    dropdown.classList.remove('active');
                });
            }
        });
    }

    hasDropdowns.forEach(dropdown => {
        const parentLink = dropdown.querySelector('a');

        parentLink.addEventListener('click', function(event) {
            if (parentLink.getAttribute('href') === '#') {
                event.preventDefault();
            }

            const wasActive = dropdown.classList.contains('active');

            hasDropdowns.forEach(otherDropdown => {
                if (otherDropdown !== dropdown) {
                    otherDropdown.classList.remove('active');
                }
            });

            if (!wasActive) {
                dropdown.classList.add('active');
            } else {
                dropdown.classList.remove('active');
            }
        });
    });

    document.addEventListener('click', function(event) {
        if (myMenuBar && myMenuBar.classList.contains('open') &&
            !myMenuBar.contains(event.target) && !allOptionsButton.contains(event.target)) {
            myMenuBar.classList.remove('open');
            hasDropdowns.forEach(dropdown => {
                dropdown.classList.remove('active');
            });
        }
    });
});

function showMessage(message, type = 'info', duration = 3000) {
    const messageBox = document.getElementById('messageBox');
    if (!messageBox) {
        console.error("Message box element not found!");
        return;
    }

    messageBox.textContent = message;
    messageBox.className = `message-box ${type}`;
    messageBox.style.display = 'block';

    setTimeout(() => {
        messageBox.style.display = 'none';
        messageBox.textContent = '';
        messageBox.className = 'message-box';
    }, duration);
}
