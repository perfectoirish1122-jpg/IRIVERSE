
/* =========================================================
   IRIVERSE — COMPLETE WEBSITE SCRIPT
   Home • Discover • Library • Favorites • Profile • Reader
========================================================= */

/* =========================
   1. BOOK DATABASE
========================= */

const books = [
{
id: "between",
title: "Between Us",
genre: "Romance • Forbidden Love",
categories: ["Romance", "Drama"],
description: "Two secret lovers separated by their families.",
cover: "cover-between",
icon: "♡",
chapters: [
{
title: "The Wall Between",
text: `Mira and Adrian lived in neighboring houses divided by a high stone wall. Their families had stopped speaking years ago, and neither knew why. Every evening, they met at the wall to share stories. They never saw each other clearly, but Mira began to recognize Adrian by his laugh, and he knew her by the way she hummed when she was nervous.`
},
{
title: "Names in the Moonlight",
text: `One night, Mira slipped a folded note beneath the wall. It held her name. Adrian replied with his own. Their secret conversations became longer, filled with dreams and fears. Mira wanted to study art in the city; Adrian hoped to become a musician. They promised to encourage each other, even when their families' old arguments threatened to keep them apart.`
},
{
title: "The Secret",
text: `Mira discovered that their families had once been close friends, until a misunderstanding over a business decision turned into years of bitterness. She wanted to tell Adrian, but worried the truth would end their friendship. When she finally confessed, he admitted he had heard fragments of the story too. Together, they decided their feelings deserved honesty, not inherited anger.`
},
{
title: "A Door in the Wall",
text: `A storm damaged the old wall, revealing a small loose section. Adrian and Mira met face to face for the first time. They were shy, laughing at how strange it felt to finally see the person whose voice they knew so well. They agreed to speak to their families, even if the conversation would be difficult.`
},
{
title: "Beyond the Wall",
text: `The truth was painful, but both families eventually listened. The old misunderstanding was settled, and apologies were offered. Mira and Adrian stood together in the garden, no longer hiding. The wall remained, but a gate was built through it. They stepped through hand in hand, choosing a love that would no longer be secret.`
}
]
},

{
id: "stars",
title: "A Tale of a Thousand Stars",
genre: "Romance • Drama",
categories: ["Romance", "Drama"],
description: "Beneath a thousand stars, two strangers begin a journey that changes everything.",
cover: "cover-stars",
icon: "✦",
chapters: [
{
title: "The Mountain Sky",
text: `Tara arrived in a mountain village hoping to escape the noise of her city life. At night, she sat outside her cabin and counted stars. Leo, a local guide, found her staring upward and offered warm coffee. They talked until the cold drove them inside. Before leaving, he promised to show her a place where the sky looked endless.`
},
{
title: "The Hidden Trail",
text: `Leo led Tara along a narrow trail to a hill overlooking the valley. She laughed when he stumbled over a root, and he pretended it was part of the tour. They shared stories about childhood and the dreams they had postponed. Tara realized she had not laughed this freely in years. Leo began looking forward to her questions.`
},
{
title: "A Wish for Tomorrow",
text: `They returned to the hill every evening. One night, Tara admitted she planned to leave soon, afraid of getting attached to a place she could not stay. Leo confessed he had always wanted to travel but felt responsible for his village. They made wishes beneath the stars—hers to be brave, his to finally follow his heart.`
},
{
title: "The Night of Falling Stars",
text: `A meteor shower filled the sky. Tara reached for Leo's hand as bright streaks crossed the darkness. Neither spoke for a while. Then Leo told her he loved her, not expecting an answer. Tara smiled through tears and said she loved him too. The stars seemed to hold their secret.`
},
{
title: "Where the Stars Stay",
text: `Tara chose to return to the city to finish her work, but she and Leo planned visits instead of goodbye. Months later, she came back with a suitcase and a new plan: she would work remotely from the village for part of each year. Under the same stars, they promised to build a life with room for both their dreams.`
}
]
},

{
id: "badbuddy",
title: "Bad Buddy",
genre: "Romance • Enemies to Lovers",
categories: ["Romance", "Drama", "BL"],
description: "Two rivals. One endless competition. Feelings neither of them planned.",
cover: "cover-badbuddy",
icon: "⚡",
chapters: [
{
title: "My Worst Enemy",
text: `Pat and Pran had competed since childhood because their families encouraged a rivalry that neither understood. At university, they argued over everything—from project ideas to the last seat in the cafeteria. Pat insisted Pran was unbearable. Pran said Pat was exhausting. Their friends noticed they always searched for each other first.`
},
{
title: "Forced Partners",
text: `Their professor paired them for a semester project. They protested, then discovered their skills fit together perfectly. Pat handled presentations; Pran organized the details. Late-night study sessions became jokes and shared snacks. Pat began saving Pran a seat, while Pran quietly checked whether Pat had eaten.`
},
{
title: "The Almost Confession",
text: `After a competition, Pat found Pran alone on the rooftop. Pran admitted he was tired of being treated like an enemy because of their families. Pat said he was tired too—and that he liked Pran more than he knew how to explain. The words hung between them. Pran smiled, asking Pat to say it again when he wasn't scared.`
},
{
title: "Choosing Each Other",
text: `They finally talked honestly. Pat apologized for hiding behind jokes, and Pran admitted he had been afraid their friendship would be another thing their families could ruin. They decided to date quietly at first, but not because they were ashamed. They simply wanted time to understand their new happiness.`
},
{
title: "Not Rivals Anymore",
text: `When their families learned the truth, the old arguments resurfaced. Pat and Pran stood together and refused to be pulled apart. Their parents slowly realized the rivalry had hurt their children more than it helped. At graduation, Pat took Pran's hand in front of everyone. "Still my favorite opponent," he teased. "Your boyfriend," Pran corrected.`
}
]
},
  {
id: "kinn",
title: "KinnPorsche",
genre: "Action • Mafia • Romance",
categories: ["Romance", "Action", "BL"],
description: "A dangerous world of power, loyalty, secrets, and unexpected attraction.",
cover: "cover-kinn",
icon: "♠",
chapters: [
{
title: "The Night Everything Changed",
text: `Porsche worked late at a bar, trying to earn enough to support his younger brother. One night, he helped a stranger escape a group of attackers. The stranger was Kinn, heir to a powerful family. Kinn offered Porsche a job as his personal bodyguard. Porsche laughed at the impossible offer—until he learned how much his brother's future could depend on it.`
},
{
title: "The Offer",
text: `Porsche accepted, with one condition: Kinn could not treat him like a servant. Training was difficult, and Porsche disliked the mansion's strict rules. Kinn was stern, but he noticed Porsche's courage and quick instincts. Their arguments became a strange comfort amid the tense household.`
},
{
title: "Trust Under Pressure",
text: `A security scare forced them to rely on each other. Porsche protected Kinn, while Kinn made sure Porsche was safe afterward. For the first time, Kinn admitted he was tired of everyone seeing only his family name. Porsche saw the lonely person beneath the polished suit and began to care.`
},
{
title: "The Line They Crossed",
text: `Kinn confessed his feelings, knowing their positions made everything complicated. Porsche worried that love could become another obligation. They agreed to be honest and to keep their relationship separate from orders and duties. Kinn asked—not commanded—Porsche to stay beside him. Porsche answered with a kiss.`
},
{
title: "A Choice of Their Own",
text: `When a family crisis threatened to dictate their future, Porsche and Kinn faced it together. Porsche chose to remain, not because of a contract, but because he loved Kinn. Kinn promised to build a life where Porsche could speak freely and choose freely. Their world remained dangerous, but their bond was no longer a secret between them.`
}
]
},

{
id: "fanboy",
title: "Mr. Fanboy",
genre: "Romance • Celebrity • Drama",
categories: ["Romance", "Drama"],
description: "A fanboy's admiration becomes an unexpected friendship—and something more.",
cover: "cover-fanboy",
icon: "📷",
chapters: [
{
title: "Behind the Camera",
text: `Eli had followed actor Noah Reyes's career for years, collecting posters and watching every interview. When Eli's photography class offered a backstage internship, he nearly fainted at the chance. He promised himself to act professional. Noah turned out to be kinder—and much funnier—than the polished celebrity on screen.`
},
{
title: "One More Picture",
text: `Noah remembered Eli's name and asked him to take portraits for a charity campaign. During breaks, they talked about music, favorite food, and the pressure of being watched. Eli tried not to fangirl, but Noah's easy smile made it difficult. Noah said Eli's photographs made him look like a real person.`
},
{
title: "Not Just an Idol",
text: `Eli worried Noah only liked having a devoted fan around. He finally admitted he had admired Noah for years. Noah thanked him, then confessed he wanted to know Eli beyond the posters and performances. Their friendship grew through quiet coffee dates and conversations without cameras.`
},
{
title: "A Different Kind of Spotlight",
text: `When rumors began online, Eli stepped back, afraid of becoming a headline. Noah asked him to meet privately and said he didn't want their connection decided by strangers. Eli told Noah he liked him, but needed to feel like an equal. Noah agreed, and they took things slowly.`
},
{
title: "The Boy Behind the Fan",
text: `At the charity event, Noah introduced Eli as the photographer who had become one of his favorite people. Later, away from the crowd, he asked Eli to be his boyfriend. Eli laughed that he never imagined his favorite actor would ask him that. Noah replied, "I'm asking the person, not the fan." Eli said yes.`
}
]
},
  {
id: "together",
title: "Together the Series",
genre: "Romance • Married Life",
categories: ["Romance", "Drama"],
description: "A married couple learns that love is not only a promise, but a choice made every day.",
cover: "cover-together",
icon: "♥",
chapters: [
{
title: "The Quiet Morning",
text: `After five years of marriage, Sam and Lila had grown comfortable—and a little careless. Their mornings were filled with alarms, hurried breakfasts, and forgotten conversations. One day, Lila found an old note Sam had written before their wedding: "I want to know every version of you." She wondered when they had stopped asking.`
},
{
title: "Dinner for Two",
text: `Sam planned a surprise dinner, but work delayed him. Lila was disappointed, and their small frustration turned into an argument about feeling unseen. They apologized, then agreed to put their phones away for one meal each week. Their first phone-free dinner was awkward, then unexpectedly full of laughter.`
},
{
title: "The Photograph",
text: `They found wedding photographs while cleaning. In one picture, Lila was laughing so hard she had closed her eyes, and Sam was looking at her instead of the camera. They remembered their early dreams and admitted they had let routine bury them. Together, they chose one new adventure to plan.`
},
{
title: "Learning Again",
text: `A weekend trip brought them to the seaside where they had first met. They walked, talked, and listened without rushing to solve everything. Sam confessed he feared he was becoming a disappointing husband. Lila told him love was not perfection; it was showing up and trying again.`
},
{
title: "Still Choosing You",
text: `Back home, they made small promises: morning coffee together, honest check-ins, and more kindness during stressful days. Their marriage was not magically perfect, but it felt alive again. Sam held Lila's hand and said, "I would choose you in every ordinary day." She kissed him and answered, "Especially those days."`
}
]
},

{
id: "until",
title: "Until We Meet Again",
genre: "Romance • Reincarnation",
categories: ["Romance", "Drama", "Fantasy"],
description: "Two lovers separated in one life tie a red string and promise to find each other again.",
cover: "cover-until",
icon: "🧵",
chapters: [
{
title: "The Red String",
text: `In a quiet town long ago, Amara and Elias loved each other, but circumstances kept them apart. On the night they had to say goodbye, Amara tied a red string around their wrists. "If this life cannot give us forever," she whispered, "promise me we'll find each other in another." Elias tied the other end around his wrist and promised.`
},
{
title: "A Promise at Dawn",
text: `They dreamed of a future they never reached. Before they parted, Elias told Amara to look for the red string in her dreams. She promised she would. Their last meeting ended beneath a dawn sky, with the thread between their hands and words they could not finish. They hoped the universe would remember.`
},
{
title: "A Familiar Feeling",
text: `Many years later, in a new life, Ana kept dreaming of a red thread and a face she could never quite see. She met Eli at a bookstore when they both reached for the same novel. Their hands touched, and a strange warmth settled over them. They laughed at the coincidence, but neither could explain the feeling of recognition.`
},
{
title: "The Dream Returns",
text: `The dreams grew clearer. Ana and Eli began sharing them, discovering they saw the same old town and the same farewell. At a festival, a vendor tied red strings around their wrists. Eli stared at the knot, suddenly remembering a promise. Ana's eyes filled with tears, though she didn't know why.`
},
{
title: "Found Again",
text: `They visited a hill outside town and watched the sunrise. The memories came gently: the old promise, the lost love, the hope of another chance. Eli took Ana's hand. "I think we found each other." Ana smiled, tying a small red thread around their joined wrists. This time, they had a whole life ahead—and they chose to spend it together.`
}
]
}
];




/* =========================
   2. STORAGE FUNCTIONS
========================= */

function readStorage(key, defaultValue) {
    try {
        const saved = localStorage.getItem(key);

        if (saved === null) return defaultValue;

        return JSON.parse(saved);
    } catch (error) {
        console.warn("Storage read error:", error);
        return defaultValue;
    }
}

function saveStorage(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
        console.warn("Storage save error:", error);
    }
}

let favorites = readStorage("iriverseFavorites", []);
let progress = readStorage("iriverseProgress", {});
let userName = localStorage.getItem("iriverseName") || "Story Lover";
let readerFontSize = Number(localStorage.getItem("iriverseFontSize")) || 18;
let selectedCategory = "All";

/* =========================
   3. HELPERS
========================= */

function escapeHTML(value) {
    return String(value ?? "")
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");
}

function getBook(id) {
    return books.find(book => book.id === id);
}

function getProgress(book) {
    if (!progress[book.id]) {
        return {
            chapter: 0,
            finished: false
        };
    }

    return progress[book.id];
}

function saveAll() {
    saveStorage("iriverseFavorites", favorites);
    saveStorage("iriverseProgress", progress);
}

/* =========================
   4. BOOK COVER GENERATOR
========================= */


function makeCover(book) {
    const coverImages = {
        between: "covers/between.jpg",
        stars: "covers/stars.jpg",
        badbuddy: "covers/badbuddy.jpg",
        kinn: "covers/kinn.jpg",
        fanboy: "covers/fanboy.jpg",
        together: "covers/together.jpg",
        until: "covers/until.jpg"
    };

    return `
        <div class="book-cover ${book.cover}">
            <img
                src="${coverImages[book.id]}"
                alt="${book.title} book cover"
                class="cover-image"
            >
        </div>
    `;
}


/* =========================
   5. BOOK CARD GENERATOR
========================= */

function bookCard(book) {
    const isFavorite = favorites.includes(book.id);

    return `
        <div class="book-card">

            ${makeCover(book)}

            <h3>${escapeHTML(book.title)}</h3>

            <div class="genre">
                ${escapeHTML(book.genre)}
            </div>

            <div class="book-card-buttons">

                <button class="primary-btn"
                    onclick="readBook('${book.id}')">
                    Read Now
                </button>

                <button class="heart-btn ${isFavorite ? "favorited" : ""}"
                    onclick="toggleFavorite('${book.id}')"
                    aria-label="Toggle favorite">
                    ${isFavorite ? "♥" : "♡"}
                </button>

            </div>

        </div>
    `;
}

/* =========================
   6. PAGE NAVIGATION
========================= */

function goToPage(page) {
    const sections = document.querySelectorAll(".page-section");

    if (!sections.length) return;

    sections.forEach(section => {
        section.classList.remove("active");
    });

    const selected = document.getElementById(page);

    if (selected) {
        selected.classList.add("active");
    }

    document.querySelectorAll(".nav-link").forEach(link => {
        link.classList.toggle("active", link.dataset.page === page);
    });

    document.querySelectorAll(".mobile-nav button").forEach(button => {
        button.classList.toggle("active", button.dataset.page === page);
    });

    document.getElementById("sidebar")?.classList.remove("open");

    if (page === "home") renderHome();
    if (page === "discover") filterBooks();
    if (page === "library") renderLibrary();
    if (page === "favorites") renderFavorites();
    if (page === "profile") renderProfile();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

/* DESKTOP NAVIGATION */

document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", event => {
        event.preventDefault();
        goToPage(link.dataset.page);
    });
});

/* MOBILE MENU */

const menuToggle = document.getElementById("menuToggle");

if (menuToggle) {
    menuToggle.addEventListener("click", () => {
        document.getElementById("sidebar")?.classList.toggle("open");
    });
}

/* MOBILE BOTTOM NAV */

document.querySelectorAll(".mobile-nav button").forEach(button => {
    button.addEventListener("click", () => {
        goToPage(button.dataset.page);
    });
});

/* =========================
   7. HOME PAGE
========================= */

function renderHome() {
    const featuredContainer = document.getElementById("featuredBook");
    const popularContainer = document.getElementById("popularBooks");

    if (!featuredContainer || !popularContainer) return;

    const featuredBook = books[0];

    featuredContainer.innerHTML = `
        <div class="featured-card">

            ${makeCover(featuredBook)}

            <div class="featured-info">

                <span class="eyebrow">FEATURED NOVEL</span>

                <h2>${escapeHTML(featuredBook.title)}</h2>

                <p>${escapeHTML(featuredBook.description)}</p>

                <button class="primary-btn"
                    onclick="readBook('${featuredBook.id}')">
                    Read Now →
                </button>

            </div>

        </div>
    `;

    popularContainer.innerHTML = books
        .slice(0, 4)
        .map(bookCard)
        .join("");

    renderContinueReading();
}

/* =========================
   8. DISCOVER & SEARCH
========================= */

function setupDiscover() {
    const searchInput = document.getElementById("searchInput");

    if (searchInput) {
        searchInput.addEventListener("input", filterBooks);
    }

    document.querySelectorAll(".category-btn").forEach(button => {
        button.addEventListener("click", () => {
            selectedCategory = button.dataset.category || "All";

            document.querySelectorAll(".category-btn").forEach(btn => {
                btn.classList.remove("active");
            });

            button.classList.add("active");

            filterBooks();
        });
    });

    filterBooks();
}

function filterBooks() {
    const container = document.getElementById("discoverBooks");

    if (!container) return;

    const searchInput = document.getElementById("searchInput");

    const searchTerm = searchInput
   ?
      searchInput.value.trim().toLowerCase()
        : "";

    const filteredBooks = books.filter(book => {
        const title = book.title.toLowerCase();
        const genre = book.genre.toLowerCase();
        const description = book.description.toLowerCase();

        const matchesSearch =
            title.includes(searchTerm) ||
            genre.includes(searchTerm) ||
            description.includes(searchTerm) ||
            book.categories.some(category =>
                category.toLowerCase().includes(searchTerm)
            );

        const matchesCategory =
            selectedCategory === "All" ||
            book.categories.some(category =>
                category.toLowerCase() === selectedCategory.toLowerCase()
            );

        return matchesSearch && matchesCategory;
    });

    container.innerHTML = filteredBooks.map(bookCard).join("");

    const emptyMessage = document.getElementById("noSearchResults");

    if (emptyMessage) {
        emptyMessage.classList.toggle("hidden", filteredBooks.length > 0);
    }
}

/* =========================
   9. FAVORITES
========================= */

function toggleFavorite(id) {
    const book = getBook(id);

    if (!book) return;

    if (favorites.includes(id)) {
        favorites = favorites.filter(favoriteId => favoriteId !== id);
    } else {
        favorites.push(id);
    }

    saveAll();
    refreshAll();
}

function renderFavorites() {
    const container = document.getElementById("favoriteBooks");
    const emptyMessage = document.getElementById("emptyFavorites");

    if (!container) return;

    const favoriteBooks = books.filter(book =>
        favorites.includes(book.id)
    );

    container.innerHTML = favoriteBooks.map(bookCard).join("");

    if (emptyMessage) {
        emptyMessage.classList.toggle("hidden", favoriteBooks.length > 0);
    }
}

function clearFavorites() {
    if (!favorites.length) {
        alert("You don't have any favorites to remove.");
        return;
    }

    const confirmed = confirm("Remove all books from your Favorites?");

    if (!confirmed) return;

    favorites = [];

    saveAll();
    refreshAll();
}

/* =========================
   10. MY LIBRARY
========================= */
   
function renderLibrary() {
    const container = document.getElementById("libraryBooks");
    const emptyMessage = document.getElementById("emptyLibrary");

    if (!container) return;

    const readingBooks = books.filter(book => progress[book.id]);

    container.innerHTML = readingBooks.map(bookCard).join("");

    if (emptyMessage) {
        emptyMessage.classList.toggle("hidden", readingBooks.length > 0);
    }
}

/* =========================
   11. CONTINUE READING
========================= */

function renderContinueReading() {
    const container = document.getElementById("continueReading");

    if (!container) return;

    const readingBooks = books.filter(book => progress[book.id]);

    if (readingBooks.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div>✦</div>
                <h3>Your reading journey begins here</h3>
                <p>Choose a book and start reading.</p>
                <button class="primary-btn"
                    onclick="goToPage('discover')">
                    Discover Stories
                </button>
            </div>
        `;

        return;
    }

    container.innerHTML = readingBooks.map(book => {
        const savedProgress = getProgress(book);

        const chapterIndex = Math.min(
            savedProgress.chapter,
            book.chapters.length - 1
        );

        const chapter = book.chapters[chapterIndex];

        const percentage = savedProgress.finished
            ? 100
            : Math.round(
                ((chapterIndex + 1) / book.chapters.length) * 100
            );

        return `
            <div class="continue-card">

                ${makeCover(book)}

                <div style="flex:1">

                    <h3>${escapeHTML(book.title)}</h3>

                    <p>
                        ${savedProgress.finished
                            ? "Finished reading"
                            : "Chapter " + (chapterIndex + 1) +
                            ": " + escapeHTML(chapter.title)}
                    </p>

                    <div class="progress-track">
                        <div class="progress-fill"
                            style="width:${percentage}%">
                        </div>
                    </div>

                    <button class="primary-btn"
                        onclick="readBook('${book.id}')">
                        ${savedProgress.finished
                            ? "Read Again →"
                            : "Continue →"}
                    </button>

                </div>

            </div>
        `;
    }).join("");
}

/* =========================
   12. PROFILE
========================= */

function renderProfile() {
    const nameElement = document.getElementById("profileName");

    if (!nameElement) return;

    nameElement.textContent = userName;

    const readingCount = Object.keys(progress).filter(id =>
        !progress[id].finished
    ).length;

    const finishedCount = Object.keys(progress).filter(id =>
        progress[id].finished
    ).length;

    const readingElement = document.getElementById("statReading");
    const favoriteElement = document.getElementById("statFavorites");
    const finishedElement = document.getElementById("statFinished");

    if (readingElement) readingElement.textContent = readingCount;
    if (favoriteElement) favoriteElement.textContent = favorites.length;
    if (finishedElement) finishedElement.textContent = finishedCount;
}

function editProfile() {
    const newName = prompt("Enter your reader name:", userName);

    if (newName === null) return;

    const trimmedName = newName.trim();

    if (!trimmedName) {
        alert("Please enter a name.");
        return;
    }

    userName = trimmedName;

    localStorage.setItem("iriverseName", userName);

    renderProfile();
}

/* =========================
   13. WEBSITE THEME
========================= */

function toggleTheme() {
    document.body.classList.toggle("light-mode");

    const lightMode = document.body.classList.contains("light-mode");

    localStorage.setItem("iriverseTheme", lightMode ? "light" : "dark");

    const label = document.getElementById("themeLabel");

    if (label) {
        label.textContent = lightMode ? "Light Mode ☀" : "Dark Mode ✦";
    }
}

function applyTheme() {
    const savedTheme = localStorage.getItem("iriverseTheme");

    if (savedTheme === "light") {
        document.body.classList.add("light-mode");
    }

    const label = document.getElementById("themeLabel");

    if (label) {
        label.textContent =
            savedTheme === "light" ? "Light Mode ☀" : "Dark Mode ✦";
    }
}

/* =========================
   14. RESET READING PROGRESS
========================= */

function resetProgress() {
    if (Object.keys(progress).length === 0) {
        alert("You don't have any reading progress to reset.");
        return;
    }

    const confirmed = confirm(
        "Reset your reading progress for every book?"
    );

    if (!confirmed) return;

    progress = {};

    saveAll();
    refreshAll();

    alert("Your reading progress has been reset.");
}

/* =========================
   15. REFRESH WEBSITE DATA
========================= */

function refreshAll() {
    if (document.getElementById("app")) {
        renderHome();
        filterBooks();
        renderFavorites();
        renderLibrary();
        renderProfile();
    }

    if (document.getElementById("readerTitle")) {
        updateReaderFavorite();
    }
}

/* =========================
   16. OPEN A BOOK
========================= */

function readBook(id) {
    const book = getBook(id);

    if (!book) {
        alert("Sorry, this book could not be found.");
        return;
    }

    window.location.href =
        "project.html?book=" + encodeURIComponent(book.id);
}

/* =========================
   17. READER VARIABLES
========================= */

let currentBook = null;
let currentChapter = 0;

/* =========================
   18. INITIALIZE READER
========================= */

function loadReader() {
    const params = new URLSearchParams(window.location.search);

    const bookId = params.get("book");

    currentBook = getBook(bookId);

    if (!currentBook) {
        const titleElement = document.getElementById("readerTitle");
        const storyElement = document.getElementById("storyText");

        if (titleElement) titleElement.textContent = "Story Not Found";

        if (storyElement) {
            storyElement.innerHTML = `
                <p>This book could not be found.</p>
                <p>Please return to IRIVERSE and choose a story.</p>
            `;
        }

        return;
    }

    /* Create progress record if new */

    if (!progress[currentBook.id]) {
        progress[currentBook.id] = {
            chapter: 0,
            finished: false
        };

        saveAll();
    }

    /* Start at saved chapter */

    const savedProgress = getProgress(currentBook);

    currentChapter = savedProgress.finished
        ? 0
        : savedProgress.chapter;

    /* Display book information */

    const titleElement = document.getElementById("readerTitle");
    const genreElement = document.getElementById("readerGenre");
    const coverElement = document.getElementById("readerCover");

    if (titleElement) {
        titleElement.textContent = currentBook.title;
    }

    if (genreElement) {
        genreElement.textContent = currentBook.genre;
    }

    if (coverElement) {
        coverElement.innerHTML = makeCover(currentBook);
    }

    /* Populate chapters */

    populateChapterSelect();

    /* Display saved chapter */

    loadChapter(currentChapter);

    updateReaderFavorite();

    applyReaderFontSize();
}

/* =========================
   19. CHAPTER SELECT MENU
========================= */
 
function populateChapterSelect() {
    const select = document.getElementById("chapterSelect");

    if (!select || !currentBook) return;

    select.innerHTML = currentBook.chapters.map((chapter, index) => {
        return `
            <option value="${index}">
                Chapter ${index + 1}: ${escapeHTML(chapter.title)}
            </option>
        `;
    }).join("");

    select.onchange = function() {
        loadChapter(Number(this.value));
    };
}

/* =========================
   20. LOAD A CHAPTER
========================= */

function loadChapter(index) {
    if (!currentBook) return;

    index = Number(index);

    if (index < 0 || index >= currentBook.chapters.length) {
        return;
    }

    currentChapter = index;

    const chapter = currentBook.chapters[currentChapter];

    const numberElement = document.getElementById("chapterNumber");
    const titleElement = document.getElementById("chapterTitle");
    const textElement = document.getElementById("storyText");
    const selectElement = document.getElementById("chapterSelect");

    if (numberElement) {
        numberElement.textContent = "CHAPTER " + (currentChapter + 1);
    }

    if (titleElement) {
        titleElement.textContent = chapter.title;
    }

    /* Turn story paragraphs into HTML */

    if (textElement) {
        textElement.innerHTML = chapter.text
            .split(/\n\s*\n/)
            .map(paragraph => {
                return `<p>${escapeHTML(paragraph).replace(/\n/g, "<br>")}</p>`;
            })
            .join("");

        textElement.style.fontSize = readerFontSize + "px";
    }

    if (selectElement) {
        selectElement.value = String(currentChapter);
    }

    /* Previous button */

    const previousButton = document.getElementById("previousChapter");

    if (previousButton) {
        previousButton.disabled = currentChapter === 0;
    }

    /* Next button */

    const nextButton = document.getElementById("nextChapter");

    if (nextButton) {
        nextButton.textContent =
            currentChapter === currentBook.chapters.length - 1
                ? "Finish Story ✓"
                : "Next Chapter →";
    }

    /* Save progress */

    progress[currentBook.id] = {
        chapter: currentChapter,
        finished: false
    };

    saveAll();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

/* =========================
   21. NEXT CHAPTER
========================= */

function nextChapter() {
    if (!currentBook) return;

    if (currentChapter < currentBook.chapters.length - 1) {
        loadChapter(currentChapter + 1);
        return;
    }

    /* Mark book as finished */

    progress[currentBook.id] = {
        chapter: currentChapter,
        finished: true
    };

    saveAll();

    alert("Congratulations! You finished this sample story.");

    window.location.href = "index.html";
}

/* =========================
   22. PREVIOUS CHAPTER
========================= */

function previousChapter() {
    if (!currentBook) return;

    if (currentChapter > 0) {
        loadChapter(currentChapter - 1);
    }
}

/* =========================
   23. CHAPTER LIST
========================= */

function showChapterList() {
    const select = document.getElementById("chapterSelect");

    if (select) {
        select.focus();
        select.click();
    }
}

/* =========================
   24. FAVORITE INSIDE READER
========================= */

function toggleReaderFavorite() {
    if (!currentBook) return;

    toggleFavorite(currentBook.id);

    updateReaderFavorite();
}

function updateReaderFavorite() {
    if (!currentBook) return;

    const button = document.getElementById("readerFavorite");

    if (!button) return;

    const isFavorite = favorites.includes(currentBook.id);

    button.classList.toggle("favorited", isFavorite);

    button.textContent = isFavorite
        ? "♥ Added to Favorites"
        : "♡ Add to Favorites";
}

/* =========================
   25. READER FONT SIZE
========================= */

function applyReaderFontSize() {
    const textElement = document.getElementById("storyText");

    if (textElement) {
        textElement.style.fontSize = readerFontSize + "px";
    }
}

function changeFontSize(change) {
    readerFontSize += Number(change);

    readerFontSize = Math.max(
        14,
        Math.min(32, readerFontSize)
    );

    localStorage.setItem("iriverseFontSize", readerFontSize);

    applyReaderFontSize();
}

/* =========================
   26. READER LIGHT/DARK MODE
========================= */

function toggleReaderTheme() {
    document.body.classList.toggle("reader-light");
}

/* =========================
   27. INITIALIZE INDEX PAGE
========================= */

if (document.getElementById("app")) {
    renderHome();
    setupDiscover();
    renderFavorites();
    renderLibrary();
    renderProfile();
    applyTheme();
}

/* =========================
   28. INITIALIZE READER PAGE
========================= */

if (document.getElementById("readerTitle")) {
    loadReader();
}

/* =========================
   END OF IRIVERSE SCRIPT
========================= */
