'use strict';

const getElement = (id, scope = document) => scope.getElementById(id);
const listen = (event, target, callback) => target.addEventListener(event, callback);

const slider = getElement('slider');
const container = getElement('sliderContainer');
const aboutSection = getElement('aboutSection');
const sliderText = getElement('sliderText');

if (slider && container && aboutSection && sliderText) {
  let isDragging = false;
  let startX = 0;
  let sliderLeft = 2;
  const lockedMessage = 'Slide to Unlock My World'; 
  const unlockThreshold = () => container.offsetWidth - slider.offsetWidth - 5; 
  const setSliderPosition = (offset) => {
    const min = 2;
    const max = container.offsetWidth - slider.offsetWidth - 2;
    if (offset < min) offset = min;
    if (offset > max) offset = max; 
    sliderLeft = offset;
    slider.style.left = `${offset}px`;  
    if (offset >= unlockThreshold()) {
      sliderText.innerText = 'Unlocked!';
      aboutSection.style.display = 'block';
    }
};

  listen('mousedown', slider, (event) => {
    isDragging = true;
    startX = event.clientX - sliderLeft;
  });

  listen('mousemove', document, (event) => {
    if (!isDragging) return;
    const offset = event.clientX - startX;
    setSliderPosition(offset);
  });

  listen('mouseup', document, () => {
    if (!isDragging) return;
    isDragging = false;

    if (sliderLeft < unlockThreshold()) {
      sliderLeft = 2;
      slider.style.left = '2px';
      sliderText.innerText = lockedMessage;
      aboutSection.style.display = 'none';
    }
  });
} else {
  console.warn('Slider UI is missing required elements.');
}
