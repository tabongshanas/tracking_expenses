"use strick"

const masked = document.querySelector('.masked');
const inputNameField = document.querySelector('.input-name-field');
const newUser = document.querySelector('.newUser');


newUser.addEventListener('click', bringInputField);

function bringInputField() {
    masked.classList.add('show-input-field');
    inputNameField.classList.add('show-input-field');
}