const reviews = document.querySelector('#review-list');
const buttons = [...document.querySelectorAll('[data-scroll]')];
function syncReviewControls(){
 const max = reviews.scrollWidth - reviews.clientWidth;
 buttons[0].disabled = reviews.scrollLeft <= 1;
 buttons[1].disabled = reviews.scrollLeft >= max - 1;
}
buttons.forEach(button => button.addEventListener('click', () => {
 const amount = reviews.firstElementChild.getBoundingClientRect().width + (parseFloat(getComputedStyle(reviews).gap) || 0);
 reviews.scrollBy({left:Number(button.dataset.scroll)*amount, behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
}));
reviews.addEventListener('scroll',syncReviewControls,{passive:true});
window.addEventListener('resize',syncReviewControls,{passive:true});
document.fonts.ready.then(syncReviewControls);
syncReviewControls();
