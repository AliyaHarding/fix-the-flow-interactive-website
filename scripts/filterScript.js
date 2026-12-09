// ------- filter fuction section -------
// const = Variable
// allesBtn = variable name
// document.getElementById('allesBtn') = variable value
//  getElementByI = function
const allesBtn = document.getElementById('allesBtn');
const reflecterenBtn = document.getElementById('reflecterenBtn');
const onderzoekenBtn = document.getElementById('onderzoekenBtn');

const articles = document.querySelectorAll('article');
const categoryTitle = document.querySelectorAll('.category-title')
const iframes = document.querySelectorAll('iframe')
const quote = document.querySelectorAll('.category-quote')

// bekijk alles filter

// leng < articles.length = operator 
// allesFilter = function
let allesFilter = function () {
    for (let leng = 0; leng < articles.length; leng++) {
        articles[leng].classList.remove('hidden');
    };

    for (let leng = 0; leng < categoryTitle.length; leng++) {
        categoryTitle[leng].classList.add('hidden');
    }

    for (let leng = 0; leng < iframes.length; leng++) {
        iframes[leng].classList.add('hidden');
    }

        for (let leng = 0; leng < quote.length; leng++) {
        quote[leng].classList.add('hidden');
    }
}



allesBtn.addEventListener('click', allesFilter);

// reflecteren filter
let reflecterenFilter = function () {
    for (let leng = 0; leng < articles.length; leng++) {
        if (articles[leng].classList.contains('reflecteren')) {
            articles[leng].classList.remove('hidden');
        } else {
            articles[leng].classList.add('hidden');
        }
    };

    for (let leng = 0; leng < categoryTitle.length; leng++) {
        if (categoryTitle[leng].classList.contains('reflecteren')) {
            categoryTitle[leng].classList.remove('hidden')
        } else {
            categoryTitle[leng].classList.add('hidden');
        }
    }

    for (let leng = 0; leng < iframes.length; leng++) {
        if (iframes[leng].classList.contains('reflecteren')) {
            iframes[leng].classList.remove('hidden')
        } else {
            iframes[leng].classList.add('hidden');
        }
    }
};

reflecterenBtn.addEventListener('click', reflecterenFilter);

// onderzoeken filter
let onderzoekenFilter = function () {
    for (let leng = 0; leng < articles.length; leng++) {
        if (articles[leng].classList.contains('onderzoeken')) {
            articles[leng].classList.remove('hidden');
        } else {
            articles[leng].classList.add('hidden');
        }
    };

    for (let leng = 0; leng < categoryTitle.length; leng++) {
        if (categoryTitle[leng].classList.contains('onderzoeken')) {
            categoryTitle[leng].classList.remove('hidden')
        } else {
            categoryTitle[leng].classList.add('hidden');
        }
    }

    for (let leng = 0; leng < iframes.length; leng++) {
        if (iframes[leng].classList.contains('onderzoeken')) {
            iframes[leng].classList.remove('hidden')
        } else {
            iframes[leng].classList.add('hidden');
        }
    }
};

onderzoekenBtn.addEventListener('click', onderzoekenFilter);