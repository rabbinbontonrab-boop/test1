const menuObj = {
  menuBtn: document.getElementById('header-btn'),
  overlay: document.getElementById('overlay'),
  overlayMenu: document.getElementById('overlay-menu'),
  page: document.getElementById('page')
}

const {menuBtn} = menuObj;

menuBtn.addEventListener('click', () => {
  Object.values(menuObj).forEach(element => {
    element.classList.add('active');
  });
});

const closeMenu = () => {
  Object.values(menuObj).forEach(item => {
    item.classList.remove('active');
  });
}

const overlay = document.getElementById('overlay'),
      menuMarkBtn = document.getElementById('overlay-mark-btn'),
      {page} = menuObj;

menuMarkBtn.addEventListener('click', closeMenu);

overlay.addEventListener('click', (event) => {
  if (event.target === overlay) closeMenu();
});


document.querySelectorAll('.overlay__menu-link').forEach(link => {
  link.addEventListener('click', function (event) {
    event.preventDefault();

    const targetId = this.getAttribute('href');
    const targetElement = document.querySelector(targetId);

    closeMenu();

    setTimeout(() => {
      targetElement.scrollIntoView();
    }, 350);

  });
});


const scrollFunc = (sectionId) => document.getElementById(sectionId).scrollIntoView();


let counterClicks = 0,
    maxClicks = 10,
    distance = 0;

const shiftDistance = 190;

const leftSliderBtn = document.getElementById('left-slider-btn'),
      rightSliderBtn = document.getElementById('right-slider-btn'),
      slider = document.getElementById('slider-line');


const moveSlider = (direction) => {
  if (direction === 'left') {
    distance += shiftDistance;
    slider.style.transform = `translateX(${distance}px)`;
  } else if (direction === 'right') {
    distance -= shiftDistance;
    slider.style.transform = `translateX(${distance}px)`;
  }
}

const checkCounter = () => {
  if (counterClicks === 9) {
    rightSliderBtn.disabled = true;
    rightSliderBtn.classList.add('disabled');
  } else {
    rightSliderBtn.disabled = false;
    rightSliderBtn.classList.remove('disabled');
  }

  if (counterClicks === 0) {
    leftSliderBtn.disabled = true;
    leftSliderBtn.classList.add('disabled');
  } else {
    leftSliderBtn.disabled = false;
    leftSliderBtn.classList.remove('disabled');
  }
}

checkCounter();

[leftSliderBtn, rightSliderBtn].forEach(btn => {
  btn.addEventListener('click', () => {
    if (btn === leftSliderBtn) {
      counterClicks--;
      moveSlider('left');
      checkCounter();
    } else if (btn === rightSliderBtn) {
      counterClicks++;
      moveSlider('right');
      checkCounter();
    }
  });
});

const formBtn = document.getElementById('form-btn');

formBtn.addEventListener('click', (event) => {
  event.preventDefault();

  window.location.href = 'https://24-finance.org/l/6IIDc74z/';
})