const button = document.querySelector('button');
const output = document.querySelector('.output');
const el= document.querySelector('header');

button.addEventListener('click', (e) => {
    output.textContent = 'Люблю тебя, малышка!';
    el.classList.toggle('wrapper-none')
})