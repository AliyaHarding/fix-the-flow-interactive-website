// ------- filter fuction section -------
// const = Variable
// allesBtn = variable name
// document.getElementById('allesBtn') = variable value
//  getElementByI = function
// Step 1: Select the filter buttons and content from the DOM
const allesBtn = document.getElementById('allesBtn');
const opVraagBtn = document.getElementById('op-vraagBtn');
const reflecterenBtn = document.getElementById('reflecterenBtn');
const onderzoekenBtn = document.getElementById('onderzoekenBtn');
const creatiefBtn = document.getElementById('creatiefBtn');
const plannenBtn = document.getElementById('plannenBtn');
const communicerenBtn = document.getElementById('communicerenBtn');
const lerenBtn = document.getElementById('lerenBtn');
let activeFilterButton = allesBtn;

// Collect the page content so each filter can change what is visible.
const articles = document.querySelectorAll('article');
const categoryTitle = document.querySelector('.category-title')
const categoryVideo = document.querySelector('.category-intro')
const quote = document.querySelectorAll('.category-quote')

// Select the mobile filter buttons.
const mobileAllesBtn = document.getElementById('mobile-allesBtn');
const mobileOpVraagBtn = document.getElementById('mobile-op-vraagBtn');
const mobileReflecterenBtn = document.getElementById('mobile-reflecterenBtn');
const mobileOnderzoekenBtn = document.getElementById('mobile-onderzoekenBtn');
const mobileCreatiefBtn = document.getElementById('mobile-creatiefBtn');
const mobilePlannenBtn = document.getElementById('mobile-plannenBtn');
const mobileCommunicerenBtn = document.getElementById('mobile-communicerenBtn');
const mobileLerenBtn = document.getElementById('mobile-lerenBtn');


// bekijk alles filter
// leng < articles.length = operator 
// allesFilter = function
// Show every article and hide the headings, videos, and quotes in the overview.
let allesFilter = function () {
    // Replace the heading text so it matches the selected filter.
    categoryTitle.textContent = "Bekijk alles"
    // Set the heading background to the CSS color for the overview.
    categoryTitle.style.backgroundColor = 'var(--color-neutral-dark)'

    // Step 3: Add or remove the hidden CSS class to show or hide content
    // Loop through each group so every element gets the right visibility for the overview.
    for (let leng = 0; leng < articles.length; leng++) {
        articles[leng].classList.remove('hidden');
    };
    // Hide the video and clear its source to stop playback.
    categoryVideo.classList.add('hidden');
    categoryVideo.removeAttribute('src');

    for (let leng = 0; leng < quote.length; leng++) {
        quote[leng].classList.add('hidden');
    }
}



// Step 2: Run this filter when its button is clicked
function selectAllesFilter() {
    activeFilterButton.classList.remove('is-active');
    activeFilterButton = allesBtn;
    allesBtn.classList.add('is-active');
    allesFilter();
}

allesBtn.addEventListener('click', selectAllesFilter);

// Step 2: Run the Op vraag filter when its button is clicked
function opVraagFilter() {
    activeFilterButton.classList.remove('is-active');
    activeFilterButton = opVraagBtn;
    opVraagBtn.classList.add('is-active');
    // Show the same content as Bekijk alles and set the heading to Op vraag.
    allesFilter();
    categoryTitle.textContent = "Op vraag"
}

opVraagBtn.addEventListener('click', opVraagFilter);

// reflecteren filter
// Show articles, headings, and videos that belong to Reflecteren.
let reflecterenFilter = function () {
    activeFilterButton.classList.remove('is-active');
    activeFilterButton = reflecterenBtn;
    reflecterenBtn.classList.add('is-active');

        // Replace the heading text so it matches the selected filter.
    categoryTitle.textContent = "Leren over jezelf en reflecteren"
    // Set the heading background to the CSS color for Reflecteren.
    categoryTitle.style.backgroundColor = 'var(--color-theme-01-neutral)'
    // Step 3: Add or remove the hidden CSS class to show or hide content
    // Loop through the articles, headings, and videos so each one can be checked for Reflecteren.
    for (let leng = 0; leng < articles.length; leng++) {
        // Check the article's category class to decide whether to show it.
        if (articles[leng].classList.contains('reflecteren')) {
            articles[leng].classList.remove('hidden');
        } else {
            articles[leng].classList.add('hidden');
        }
    };

    // Load the Reflecteren video in the shared iframe.
    categoryVideo.src = 'https://www.youtube.com/embed/UQa9sK42OOM?si=i2ohIZ9D7JKS34dD';
    categoryVideo.classList.remove('hidden');
};

// Step 2: Run this filter when its button is clicked
reflecterenBtn.addEventListener('click', reflecterenFilter);

// onderzoeken filter
// Show articles, headings, and videos that belong to Onderzoeken.
let onderzoekenFilter = function () {
    activeFilterButton.classList.remove('is-active');
    activeFilterButton = onderzoekenBtn;
    onderzoekenBtn.classList.add('is-active');

    // Replace the heading text so it matches the selected filter.
    categoryTitle.textContent = "Onderzoeken en begrijpen"
    // Set the heading background to the CSS color for Onderzoeken.
    categoryTitle.style.backgroundColor = 'var(--color-theme-02-neutral)'
    // Step 3: Add or remove the hidden CSS class to show or hide content
    // Loop through the articles, headings, and videos so each one can be checked for Onderzoeken.
    for (let leng = 0; leng < articles.length; leng++) {
        // Hide articles from other categories so the selected category is easier to browse.
        if (articles[leng].classList.contains('onderzoeken')) {
            articles[leng].classList.remove('hidden');
        } else {
            articles[leng].classList.add('hidden');
        }
    };

    // Load the Onderzoeken video in the shared iframe.
    categoryVideo.src = 'https://www.youtube.com/embed/yr-rRMElLFg?si=IzRYIHChWqnOD7xo';
    categoryVideo.classList.remove('hidden');
};

// Step 2: Run this filter when its button is clicked
onderzoekenBtn.addEventListener('click', onderzoekenFilter);

// creatief filter
// Show articles and videos that belong to Creatief.
let creatiefFilter = function () {
    activeFilterButton.classList.remove('is-active');
    activeFilterButton = creatiefBtn;
    creatiefBtn.classList.add('is-active');

    // Replace the heading text so it matches the selected filter.
    categoryTitle.textContent = "Creatief denken"
    // Set the heading background to the CSS color for Creatief.
    categoryTitle.style.backgroundColor = 'var(--color-theme-03-neutral)'

    // Step 3: Add or remove the hidden CSS class to show or hide content
    // Loop through the articles and videos so each one can be checked for Creatief.
    for (let leng = 0; leng < articles.length; leng++) {
        // Hide articles from other categories so the selected category is easier to browse.
        if (articles[leng].classList.contains('creatief')) {
            articles[leng].classList.remove('hidden');
        } else {
            articles[leng].classList.add('hidden');
        }
    };

    // Load the Creatief denken video in the shared iframe.
    categoryVideo.src = 'https://www.youtube.com/embed/vC9mJ-GI7xI?si=erybKKYjwH7LctrS';
    categoryVideo.classList.remove('hidden');
};

// Step 2: Run this filter when its button is clicked
creatiefBtn.addEventListener('click', creatiefFilter);

// plannen filter
// Show articles and videos that belong to Organiseren en plannen.
let plannenFilter = function () {
    activeFilterButton.classList.remove('is-active');
    activeFilterButton = plannenBtn;
    plannenBtn.classList.add('is-active');

    // Replace the heading text so it matches the selected filter.
    categoryTitle.textContent = "Organiseren en plannen"
    // Set the heading background to the CSS color for Organiseren en plannen.
    categoryTitle.style.backgroundColor = 'var(--color-theme-04-neutral)'

    // Step 3: Add or remove the hidden CSS class to show or hide content
    // Loop through the articles so each one can be checked for Organiseren en plannen.
    for (let leng = 0; leng < articles.length; leng++) {
        // Hide articles from other categories so the selected category is easier to browse.
        if (articles[leng].classList.contains('plannen')) {
            articles[leng].classList.remove('hidden');
        } else {
            articles[leng].classList.add('hidden');
        }
    };

    // Load the Organiseren en plannen video in the shared iframe.
    categoryVideo.src = 'https://www.youtube.com/embed/KaX4moO99mA?si=7wczYkonNQefqRNH';
    categoryVideo.classList.remove('hidden');
};

// Step 2: Run this filter when its button is clicked
plannenBtn.addEventListener('click', plannenFilter);

// Show articles and the video for Communiceren en presenteren.
let communicerenFilter = function () {
    activeFilterButton.classList.remove('is-active');
    activeFilterButton = communicerenBtn;
    communicerenBtn.classList.add('is-active');

    categoryTitle.textContent = "Communiceren en presenteren"
    categoryTitle.style.backgroundColor = 'var(--color-theme-05-neutral)'

    for (let leng = 0; leng < articles.length; leng++) {
        if (articles[leng].classList.contains('communiceren')) {
            articles[leng].classList.remove('hidden');
        } else {
            articles[leng].classList.add('hidden');
        }
    };

    categoryVideo.src = 'https://www.youtube.com/embed/r51hdmjgJNw?si=7ufxZsC0UUsNL8JN';
    categoryVideo.classList.remove('hidden');
};

communicerenBtn.addEventListener('click', communicerenFilter);

// leren filter
// Show articles and videos that belong to Leren over anderen.
let lerenFilter = function () {
    activeFilterButton.classList.remove('is-active');
    activeFilterButton = lerenBtn;
    lerenBtn.classList.add('is-active');

    // Replace the heading text so it matches the selected filter.
    categoryTitle.textContent = "Leren over anderen"
    // Set the heading background to the CSS color for Leren over anderen.
    categoryTitle.style.backgroundColor = 'var(--color-theme-06-neutral)'

    // Step 3: Add or remove the hidden CSS class to show or hide content
    // Loop through the articles so each one can be checked for Leren over anderen.
    for (let leng = 0; leng < articles.length; leng++) {
        // Hide articles from other categories so the selected category is easier to browse.
        if (articles[leng].classList.contains('leren')) {
            articles[leng].classList.remove('hidden');
        } else {
            articles[leng].classList.add('hidden');
        }
    };

    // Load the Leren over anderen video in the shared iframe.
    categoryVideo.src = 'https://www.youtube.com/embed/hMSZTRgLT-o?si=2eyq-nX-g2itVNln';
    categoryVideo.classList.remove('hidden');
};

// Step 2: Run this filter when its button is clicked
lerenBtn.addEventListener('click', lerenFilter);


// Run the matching filter when a mobile button is clicked.
mobileAllesBtn.addEventListener('click', selectAllesFilter);
mobileOpVraagBtn.addEventListener('click', opVraagFilter);
mobileReflecterenBtn.addEventListener('click', reflecterenFilter);
mobileOnderzoekenBtn.addEventListener('click', onderzoekenFilter);
mobileCreatiefBtn.addEventListener('click', creatiefFilter);
mobilePlannenBtn.addEventListener('click', plannenFilter);
mobileCommunicerenBtn.addEventListener('click', communicerenFilter);
mobileLerenBtn.addEventListener('click', lerenFilter);
