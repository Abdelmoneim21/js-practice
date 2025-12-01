'use strict';
let showModel = document.querySelectorAll('.show-modal');
let show = document.querySelector('.modal');
let close = document.querySelector('.close-modal');
let overlay = document.querySelector('.overlay');

console.log(show);
for (let i = 0; i < showModel.length; i++) {
  showModel[i].addEventListener('click', function () {
    show.classList.remove('hidden');
    overlay.classList.remove('hidden');
  });
  close.addEventListener('click', function () {
    show.classList.add('hidden');
    overlay.classList.add('hidden');
  });
}
