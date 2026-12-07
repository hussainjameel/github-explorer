
interface GitHubUser {
    login: string;
    name: string | null;
    avatar_url: string;
    html_url: string;
    bio: string | null;
    location: string | null;
    company: string | null;
    blog: string;
    followers: number;
    following: number;
    public_repos: number;
    created_at: string;
}

interface GitHubRepo {
    name: string;
    full_name: string;
    html_url: string;
    description: string | null;
    language: string | null;
    stargazers_count: number;
    forks_count: number;
    updated_at: string;
}

const form = document.querySelector<HTMLFormElement>("#search-form")!;
const usernameInput = document.querySelector<HTMLInputElement>("#username-input")!;
const searchButton = document.querySelector<HTMLButtonElement>("#search-button")!;

const dashboard = document.querySelector<HTMLElement>("#dashboard")!;
const loading = document.querySelector<HTMLElement>("#loading")!;
const errorMessage = document.querySelector<HTMLElement>("#error-message")!;

const languageColors: Record<string, string> = {
    JavaScript: "#f1e05a",
    TypeScript: "#3178c6",
    Python: "#3572A5",
    Java: "#b07219",
    PHP: "#4F5D95",
    Go: "#00ADD8",
    Rust: "#dea584",
    C: "#555555",
    "C++": "#f34b7d",
    Ruby: "#701516",
    HTML: "#e34c26",
    CSS: "#563d7c",
    Shell: "#89e051"
};

function formatNumber(value: number): string {
    return new Intl.NumberFormat("en-US", {
        notation: value >= 10000 ? "compact" : "standard",
        maximumFractionDigits: 1
    }).format(value);
}

function escapeHTML(value: string): string {
    return value.replace(/[&<>"']/g, (character) => {
        const entities: Record<string, string> = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return entities[character];
    });
}

function showLoading(isLoading: boolean): void {
    loading.classList.toggle("hidden", !isLoading);
    searchButton.disabled = isLoading;
    searchButton.textContent = isLoading ? "Loading..." : "Explore →";

    if (isLoading) {
        dashboard.classList.add("hidden");
        errorMessage.classList.add("hidden");
    }
}

function showError(message: string): void {
    errorMessage.textContent = message;
    errorMessage.classList.remove("hidden");
    dashboard.classList.add("hidden");
}

async function fetchGitHubData<T>(endpoint: string): Promise<T> {
    const response = await fetch(endpoint);

    if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));

        throw new Error(
            errorData.error || errorData.message || `Request failed: ${response.status}`
        );
    }

    return response.json() as Promise<T>;
}

// Main search function
async function searchDeveloper(username: string): Promise<void> {
    const cleanUsername = username.trim();

    if (!cleanUsername) {
        showError("Please enter a GitHub username.");
        return;
    }

    showLoading(true);

    try {
        // Fetch profile and repositories simultaneously
        const [user, repos] = await Promise.all([
            fetchGitHubData<GitHubUser>(
                `/api/github/user/${encodeURIComponent(cleanUsername)}`
            ),
            fetchGitHubData<GitHubRepo[]>(
                `/api/github/user/${encodeURIComponent(cleanUsername)}/repos`
            )
        ]);

        renderDashboard(user, repos);

        errorMessage.classList.add("hidden");
        dashboard.classList.remove("hidden");

    } catch (error: unknown) {
        const message = error instanceof Error
            ? error.message
            : "Something went wrong.";

        showError(message);

    } finally {
        showLoading(false);
    }
}

// Render developer information
function renderDashboard(
    user: GitHubUser,
    repos: GitHubRepo[]
): void {

    // Profile
    const avatar = document.querySelector<HTMLImageElement>("#avatar")!;

    avatar.src = user.avatar_url;
    avatar.alt = `${user.login}'s avatar`;

    document.querySelector("#name")!.textContent =
        user.name || user.login;

    const profileLink = document.querySelector<HTMLAnchorElement>("#profile-link")!;

    profileLink.href = user.html_url;
    profileLink.textContent = `@${user.login} ↗`;

    document.querySelector("#bio")!.textContent =
        user.bio || "No biography available.";

    document.querySelector("#location")!.textContent =
        user.location ? `📍 ${user.location}` : "";

    document.querySelector("#company")!.textContent =
        user.company ? `🏢 ${user.company}` : "";

    const blogElement = document.querySelector("#blog")!;

    blogElement.textContent = user.blog ? `🔗 ${user.blog}` : "";

    document.querySelector<HTMLAnchorElement>("#github-link")!.href =
        user.html_url;

    // Calculate statistics from fetched repositories
    const totalStars = repos.reduce(
        (total, repo) => total + repo.stargazers_count, 0
    );

    const totalForks = repos.reduce(
        (total, repo) => total + repo.forks_count, 0
    );

    document.querySelector("#repo-count")!.textContent =
        formatNumber(user.public_repos);

    document.querySelector("#followers")!.textContent =
        formatNumber(user.followers);

    document.querySelector("#following")!.textContent =
        formatNumber(user.following);

    document.querySelector("#total-stars")!.textContent =
        formatNumber(totalStars);

    document.querySelector("#total-forks")!.textContent =
        formatNumber(totalForks);

    document.querySelector("#created-at")!.textContent =
        new Date(user.created_at).toLocaleDateString("en-AU", {
            month: "short",
            year: "numeric"
        });

    document.querySelector("#fetched-repos")!.textContent =
        String(repos.length);

    // Other sections
    renderLanguages(repos);
    renderRepositories(repos);

    document.querySelector("#repo-subtitle")!.textContent =
        `Showing ${Math.min(repos.length, 100)} recently updated repositories`;
}

// Calculate language distribution
function renderLanguages(repos: GitHubRepo[]): void {
    const languageContainer =
        document.querySelector<HTMLElement>("#languages")!;

    const languageCounts: Record<string, number> = {};

    repos.forEach((repo) => {
        if (repo.language) {
            languageCounts[repo.language] =
                (languageCounts[repo.language] || 0) + 1;
        }
    });

    const languages = Object.entries(languageCounts)
        .sort((a, b) => b[1] - a[1]);

    if (languages.length === 0) {
        languageContainer.innerHTML =
            '<p class="muted">No language information available.</p>';
        return;
    }

    const total = languages.reduce((sum, item) => sum + item[1], 0);

    languageContainer.innerHTML = languages.slice(0, 8).map(
        ([language, count]) => {

            const percentage = (count / total) * 100;
            const color = languageColors[language] || "#8b949e";

            return `
                <div class="language-row">
                    <div class="language-label">
                        <span>${escapeHTML(language)}</span>
                        <span>${percentage.toFixed(1)}%</span>
                    </div>

                    <div class="language-track">
                        <div
                            class="language-fill"
                            style="width: ${percentage}%; background: ${color}"
                        ></div>
                    </div>
                </div>
            `;
        }
    ).join("");
}

// Render repository cards
function renderRepositories(repos: GitHubRepo[]): void {
    const container =
        document.querySelector<HTMLElement>("#repositories")!;

    const popularRepos = [...repos]
        .sort((a, b) => b.stargazers_count - a.stargazers_count)
        .slice(0, 6);

    if (popularRepos.length === 0) {
        container.innerHTML =
            '<p class="muted">No public repositories found.</p>';
        return;
    }

    container.innerHTML = popularRepos.map((repo) => {
        const language = repo.language
            ? escapeHTML(repo.language)
            : "Not specified";

        const color = repo.language
            ? languageColors[repo.language] || "#8b949e"
            : "#8b949e";

        const description = repo.description
            ? escapeHTML(repo.description)
            : "No description provided.";

        const updated = new Date(repo.updated_at).toLocaleDateString("en-AU");

        return `
            <article class="repo-card">

                <a
                    class="repo-name"
                    href="${escapeHTML(repo.html_url)}"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    📁 ${escapeHTML(repo.name)}
                </a>

                <p>${description}</p>

                <div class="repo-meta">
                    <span class="repo-language">
                        <span class="language-dot"
                              style="background: ${color}"></span>
                        ${language}
                    </span>

                    <span>⭐ ${formatNumber(repo.stargazers_count)}</span>

                    <span>⑂ ${formatNumber(repo.forks_count)}</span>

                    <span>Updated ${updated}</span>
                </div>

            </article>
        `;
    }).join("");
}

// Search form submission
form.addEventListener("submit", (event) => {
    event.preventDefault();
    searchDeveloper(usernameInput.value);
});

// Suggested usernames
document.querySelectorAll<HTMLButtonElement>(".suggestion").forEach(
    (button) => {
        button.addEventListener("click", () => {
            const username = button.dataset.username || "";

            usernameInput.value = username;
            searchDeveloper(username);
        });
    }
);
