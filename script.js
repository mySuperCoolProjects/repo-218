const slider = document.querySelector('.cards');
let isDown = false;
let startX;
let scrollLeft;

slider.addEventListener('scrollsnapchange', e => {
  e.snapTargetInline.classList.add('snapped');
});
slider.addEventListener('scrollsnapchanging', e => {
  slider.querySelector(':scope .snapped')?.classList.remove('snapped');
});
slider.addEventListener('pointerdown', e => {
  isDown = true;
  slider.classList.add('active');
  startX = e.pageX - slider.offsetLeft;
  scrollLeft = slider.scrollLeft;
});
slider.addEventListener('pointerleave', () => {
  isDown = false;
  slider.classList.remove('active');
});
slider.addEventListener('pointerup', () => {
  isDown = false;
  slider.classList.remove('active');
});
slider.addEventListener('pointermove', e => {
  if (!isDown) return;
  e.preventDefault();
  const x = e.pageX - slider.offsetLeft;
  const walk = (x - startX) * 3; //scroll-fast
  slider.scrollLeft = scrollLeft - walk;
});
