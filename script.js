"use strick"


class createUser {

    creatingUser() {
        if (userInputName.value) {
            let userName = document.createElement('div');
            userName.classList.add('name');
            userName.innerHTML = userInputName.value;
            userNamesContainer.prepend(userName);
    
            hideInputField();
            userInputName.value = "";
    
            noUserEl.style.display = 'none';
    
            // event on a specific name
            userName.addEventListener('click', function(event) {
                if (event.target.classList.contains("user-name-bg-color")) {
                    // event.target.classList.remove('user-name-bg-color');
                    console.log(event.target)
                }
                console.log(event.target)
                // options.push(event.target);
                // console.log(options)
                // console.log(options.indexOf(event.target))
                // event.target.classList.add('user-name-bg-color');
                event.target.style.backgroundColor = 'initial';
                event.target.style.color = '#0f066041';
            })
        }
    }
}




const masked = document.querySelector('.masked');
const inputNameField = document.querySelector('.input-name-field');
const newUser = document.querySelector('.newUser');
const cancelBtn = document.querySelector('.cancel-btn');
const saveNameBtn = document.querySelector('.save-name-btn');
const userInputName = document.querySelector('.user-input-name');
const userNamesContainer = document.querySelector('.user-names');
const noUserEl = document.querySelector('.no-user');
const name = document.querySelectorAll('.name');

let options = [];

masked.classList.add('hide-input-field');
inputNameField.classList.add('hide-input-field');


newUser.addEventListener('click', bringInputField);
cancelBtn.addEventListener('click', hideInputField);

function bringInputField() {
    masked.classList.add('show-input-field');
    inputNameField.classList.add('show-input-field');
}
function hideInputField() {
    masked.classList.remove('show-input-field');
    inputNameField.classList.remove('show-input-field');

    masked.classList.add('hide-input-field');
    inputNameField.classList.add('hide-input-field');
    userInputName.value = "";
}

saveNameBtn.addEventListener('click', (e) => {
    e.preventDefault();
    
    let users = new createUser();
    users.creatingUser();
    
    // if (userInputName.value) {
    //     let userName = document.createElement('div');
    //     userName.classList.add('name');
    //     userName.innerHTML = userInputName.value;
    //     userNamesContainer.prepend(userName);

    //     hideInputField();
    //     userInputName.value = "";

    //     noUserEl.style.display = 'none';

    //     // event on a specific name
    //     userName.addEventListener('click', function(event) {
    //         if (event.target.classList.contains("user-name-bg-color")) {
    //             // event.target.classList.remove('user-name-bg-color');
    //             console.log(event.target)
    //         }
    //         console.log(event.target)
    //         // options.push(event.target);
    //         // console.log(options)
    //         // console.log(options.indexOf(event.target))
    //         // event.target.classList.add('user-name-bg-color');
    //         event.target.style.backgroundColor = 'initial';
    //         event.target.style.color = '#0f066041';
    //     })
    // }
});
