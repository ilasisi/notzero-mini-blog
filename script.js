import { formatDate } from "./utils.js";

const articlesContainer = document.querySelector(".articles-container");
const loading = document.getElementById("loading");

const fetchArticles = async () => {
    loading.style.display = "block";

    try {
        const response = await fetch("https://dev.to/api/articles");

        const articles = await response.json();

        if (Array.isArray(articles)) {
            articles.forEach((article) => {
                const articleCard = createArticleCard(article);
                articlesContainer.appendChild(articleCard);
            });
        }
    } catch (error) {
        console.log("Error fetching articles", error.message);
    } finally {
        loading.style.display = "none";
    }
};

const createArticleCard = (article) => {
    const card = document.createElement("div");
    card.className = "article-card";

    const tagsHTML = article.tag_list
        .map((tag) => `<span class="tag">#${tag}</span>`)
        .join("");

    card.innerHTML = `
        <img src="${article.cover_image || article.social_image}" alt="${article.title}" class="article-cover" />
        <div class="article-content">
            <div class="article-tags">${tagsHTML}</div>
            <h2 class="article-title">${article.title}</h2>
            <div class="article-author">
                <img src="${article.user.profile_image}" alt="${article.user.name}" class="author-image">
                <div class="author-info">
                    <div class="author-name">${article.user.name}</div>
                    <div class="article-meta">
                        <span>${formatDate(article.published_at)}</span>
                        <span>${article.reading_time_minutes} min read</span>
                        <span>${article.public_reactions_count}</span>
                    </div>
                </div>
            </div>
        </div>
    `;

    card.addEventListener("click", () => {
        window.open(article.url, "_blank");
    });

    return card;
};

fetchArticles();
