const name = '장기택';
const hour = new Date().getHours();
const greeting = document.querySelector('#greeting');
const countBox = document.querySelector('#count');
const helloButton = document.querySelector('#hello-button');
const darkButton = document.querySelector('#dark-button');
let count = 0;

function greet(name) {
  return `안녕하세요, ${name}님! 만나서 반갑습니다.`;
}

function hello(hour) {
  if (hour >= 12) {
    return '오늘도 즐거운 하루 보내세요.';
  } else {
    return '오늘도 힘차게 시작해 봅시다.';
  }
}

function countUp() {
  count = count + 1;
  countBox.textContent = `버튼 클릭 ${count}회`;
}

greeting.textContent = `${greet(name)} ${hello(hour)}`;

helloButton.addEventListener('click', function () {
  greeting.textContent = '장기택의 페이지에 오신 것을 환영합니다!';
  countUp();
});

darkButton.addEventListener('click', function () {
  const dark = document.body.classList.toggle('w3-dark-grey');
  document.body.classList.toggle('w3-light-grey', !dark);
  const cards = document.querySelectorAll('main .w3-card');
  for (let i = 0; i < cards.length; i++) {
    cards[i].classList.toggle('w3-white', !dark);
  }
  darkButton.setAttribute('aria-pressed', dark);
  countUp();
});
