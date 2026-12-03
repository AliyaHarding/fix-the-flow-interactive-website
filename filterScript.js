// ------- filter fuction section -------
const reflecterenBtn = document.getElementById('reflecterenBtn');
const onderzoekenBtn = document.getElementById('onderzoekenBtn');
const hidden = document.querySelectorAll('.hidden');


let reflecterenFilter = function(){
    for(let length = 0; length < 4; length++)
        hidden[length].classList.remove('hidden')

};

reflecterenBtn.addEventListener('click', reflecterenFilter);