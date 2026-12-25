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

// Close a compact navigation menu after navigating to the corresponding case section.
document.querySelectorAll('.mock-menu nav a').forEach(link => link.addEventListener('click', () => {
  link.closest('details').open = false;
}));

// Allow readable mockup enlargement without a modal or a second copy of the content.
document.querySelectorAll('[data-expand-mockups]').forEach(button => {
  const target = document.getElementById(button.getAttribute('aria-controls'));
  button.addEventListener('click', () => {
    const expanded = button.getAttribute('aria-pressed') !== 'true';
    button.setAttribute('aria-pressed', String(expanded));
    target.classList.toggle('is-expanded', expanded);
  });
});
