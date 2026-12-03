// ------- filter fuction section -------
const reflecterenBtn = document.getElementById('reflecterenBtn');
const onderzoekenBtn = document.getElementById('onderzoekenBtn');

const reflecteren = document.getElementsByClassName('reflecteren');
const onderzoeken = document.getElementsByClassName('onderzoeken');

let reflecterenFilter = function(){
    if(reflecteren == "reflecteren"){
        onderzoeken.style.display = "none";
        reflecteren.style.display = "none";
    }
};

reflecterenBtn.addEventListener('click', reflecterenFilter);