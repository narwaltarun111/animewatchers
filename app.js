const animeData = [
    {
        id: 1,
        title: "Attack on Titan",
        rating: 9.1,
        image: "https://images.unsplash.com/photo-1541562232579-512a21360020?auto=format&fit=crop&q=80&w=600",
        category: "trending",
        type: "all",
        release: "New",
        description: "In a world where humanity lives within enormous walled cities to protect themselves from Titans, gigantic humanoids that eat humans without reason."
    },
    {
        id: 2,
        title: "Demon Slayer",
        rating: 8.7,
        image: "https://images.unsplash.com/photo-1618336753974-aae8e04506aa?auto=format&fit=crop&q=80&w=600",
        category: "trending",
        type: "seasonal",
        release: "Update",
        description: "A young boy becomes a demon slayer after his family is slaughtered and his younger sister is turned into a demon."
    },
    {
        id: 3,
        title: "One Piece",
        rating: 8.9,
        image: "https://images.unsplash.com/photo-1560972550-aba3456b5564?auto=format&fit=crop&q=80&w=600",
        category: "ranking",
        type: "all",
        release: "Weekly",
        description: "Monkey D. Luffy and his pirate crew explore a fantastical world of endless oceans and exotic islands in search of the world's ultimate treasure."
    },
    {
        id: 4,
        title: "Solo Leveling",
        rating: 8.5,
        image: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&q=80&w=600",
        category: "new",
        type: "seasonal",
        release: "New",
        description: "In a world where hunters, humans who possess magical abilities, must battle deadly monsters to protect the human race."
    },
    {
        id: 5,
        title: "Spy x Family",
        rating: 8.6,
        image: "https://images.unsplash.com/photo-1528360983277-13d401cdc186?auto=format&fit=crop&q=80&w=600",
        category: "ranking",
        type: "seasonal",
        release: "Complete",
        description: "A spy on an undercover mission gets married and adopts a child as part of his cover. His wife and daughter have secrets of their own."
    },
    {
        id: 6,
        title: "Frieren: Beyond Journey's End",
        rating: 9.3,
        image: "https://images.unsplash.com/photo-1621478374422-35206faeddfb?auto=format&fit=crop&q=80&w=600",
        category: "trending",
        type: "all",
        release: "New",
        description: "An elf mage and her fellow adventurers have defeated the Demon King and brought peace to the land. But as an elf, she outlives her companions."
    },
    {
        id: 7,
        title: "Your Name",
        rating: 8.9,
        image: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&q=80&w=600",
        category: "ranking",
        type: "movies",
        release: "Classic",
        description: "Two strangers find themselves linked in a bizarre way. When a connection forms, will distance be the only thing to keep them apart?"
    },
    {
        id: 8,
        title: "Blue Lock",
        rating: 8.3,
        image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&q=80&w=600",
        category: "new",
        type: "seasonal",
        release: "New",
        description: "Japan's desire for World Cup glory leads the Japanese Football Association to launch a new rigorous training program."
    }
];

document.addEventListener('DOMContentLoaded', () => {
    renderAnime();
    setupComments();
    setupSearch();
    setupNavbar();
    setupTabs();
    setupModal();
});

function renderAnime(filter = 'all', searchQuery = '') {
    const grids = {
        trending: document.getElementById('trending-grid'),
        ranking: document.getElementById('ranking-grid'),
        new: document.getElementById('new-releases-grid')
    };

    Object.values(grids).forEach(g => {
        if (g) g.innerHTML = '';
    });

    const filtered = animeData.filter(anime => {
        const matchesSearch = anime.title.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesFilter = filter === 'all' || anime.type === filter;
        return matchesSearch && matchesFilter;
    });

    filtered.forEach(anime => {
        const card = createAnimeCard(anime);
        const grid = grids[anime.category];
        if (grid) grid.appendChild(card);
    });
}

function createAnimeCard(anime) {
    const div = document.createElement('div');
    div.className = 'anime-card animate-in';
    div.innerHTML = `
        <img src="${anime.image}" alt="${anime.title}">
        <div class="card-overlay">
            <span class="badge">${anime.rating} <i class="fa fa-star"></i></span>
            <h3>${anime.title}</h3>
        </div>
    `;
    div.onclick = () => openModal(anime);
    return div;
}

// --- Modal System ---

function setupModal() {
    const modal = document.getElementById('anime-modal');
    const closeBtn = document.querySelector('.modal-close');

    closeBtn.onclick = () => modal.style.display = 'none';
    window.onclick = (e) => {
        if (e.target === modal) modal.style.display = 'none';
    };
}

function openModal(anime) {
    const modal = document.getElementById('anime-modal');
    const content = document.getElementById('modal-body-content');
    
    content.innerHTML = `
        <div style="display: flex; gap: 2rem; flex-wrap: wrap;">
            <img src="${anime.image}" style="width: 300px; border-radius: 12px; object-fit: cover;">
            <div style="flex: 1; min-width: 300px;">
                <h2 style="font-size: 2.5rem; margin-bottom: 1rem;">${anime.title}</h2>
                <div style="margin-bottom: 1.5rem;">
                    <span class="badge" style="background: #ffd700; color: black;">Score: ${anime.rating}</span>
                    <span class="badge">${anime.release}</span>
                </div>
                <p style="font-size: 1.1rem; color: var(--text-dim); margin-bottom: 2rem;">${anime.description}</p>
                <button class="btn btn-primary">Watch Now</button>
            </div>
        </div>
    `;
    
    modal.style.display = 'flex';
}

// --- Comments System ---

function setupComments() {
    const commentInput = document.getElementById('comment-input');
    const postBtn = document.getElementById('post-comment');
    const commentDisplay = document.getElementById('comment-display');

    const loadComments = () => {
        const comments = JSON.parse(localStorage.getItem('animeComments') || '[]');
        commentDisplay.innerHTML = comments.map(c => `
            <div class="comment-item glass animate-in">
                <div class="comment-header">
                    <div class="avatar" style="background: ${c.color}"></div>
                    <div>
                        <div class="comment-author">${c.author}</div>
                        <div class="comment-date">${c.date}</div>
                    </div>
                </div>
                <div class="comment-body">${c.text}</div>
            </div>
        `).join('');
    };

    postBtn.addEventListener('click', () => {
        const text = commentInput.value.trim();
        if (!text) return;

        const newComment = {
            id: Date.now(),
            author: "AnimeFan_" + Math.floor(Math.random() * 1000),
            text: text,
            date: new Date().toLocaleDateString(),
            color: `hsl(${Math.random() * 360}, 70%, 60%)`
        };

        const comments = JSON.parse(localStorage.getItem('animeComments') || '[]');
        comments.unshift(newComment);
        localStorage.setItem('animeComments', JSON.stringify(comments));

        commentInput.value = '';
        loadComments();
    });

    loadComments();
}

// --- Search System ---

function setupSearch() {
    const searchInput = document.getElementById('anime-search');
    searchInput.addEventListener('input', (e) => {
        renderAnime('all', e.target.value);
    });
}

function setupNavbar() {
    const nav = document.getElementById('main-nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) nav.classList.add('scrolled');
        else nav.classList.remove('scrolled');
    });
}

function setupTabs() {
    const tabs = document.querySelectorAll('.tabs .btn');
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            renderAnime(tab.dataset.filter);
        });
    });
}
