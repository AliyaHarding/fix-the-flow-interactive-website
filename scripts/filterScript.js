// ------- filter fuction section -------
// const = Variable
// allesBtn = variable name
// document.getElementById('allesBtn') = variable value
//  getElementByI = function
// Step 1: Select the filter buttons and content from the DOM
const allesBtn = document.getElementById('allesBtn');
const reflecterenBtn = document.getElementById('reflecterenBtn');
const onderzoekenBtn = document.getElementById('onderzoekenBtn');

// Collect the page content so each filter can change what is visible.
const articles = document.querySelectorAll('article');
const categoryTitle = document.querySelector('.category-title')
const iframes = document.querySelectorAll('iframe')
const quote = document.querySelectorAll('.category-quote')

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
    for (let leng = 0; leng < iframes.length; leng++) {
        iframes[leng].classList.add('hidden');
    }

    for (let leng = 0; leng < quote.length; leng++) {
        quote[leng].classList.add('hidden');
    }
}



// Step 2: Run this filter when its button is clicked
allesBtn.addEventListener('click', allesFilter);

// reflecteren filter
// Show articles, headings, and videos that belong to Reflecteren.
let reflecterenFilter = function () {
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

    for (let leng = 0; leng < iframes.length; leng++) {
        if (iframes[leng].classList.contains('reflecteren')) {
            iframes[leng].classList.remove('hidden')
        } else {
            iframes[leng].classList.add('hidden');
        }
    }
};

// Step 2: Run this filter when its button is clicked
reflecterenBtn.addEventListener('click', reflecterenFilter);

// onderzoeken filter
// Show articles, headings, and videos that belong to Onderzoeken.
let onderzoekenFilter = function () {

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

    for (let leng = 0; leng < iframes.length; leng++) {
        if (iframes[leng].classList.contains('onderzoeken')) {
            iframes[leng].classList.remove('hidden')
        } else {
            iframes[leng].classList.add('hidden');
        }
    }
};

// Step 2: Run this filter when its button is clicked
onderzoekenBtn.addEventListener('click', onderzoekenFilter);