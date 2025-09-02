const loginForm = document.querySelector("#login-form");
const loginInput = document.querySelector("#login-form input");
const greeting = document.querySelector("#greeting");

const HIDDEN_CLASSNAME = "hidden";
const USERNAME_KEY = "username";

function onLoginSubmit(event) {
  event.preventDefault(); //브라우저의 기본 동작을 막음
  const username = loginInput.value; // loginInput.value를 username에 저장
  localStorage.setItem(USERNAME_KEY, username); // 로컬 스토리지에 입력한 값 저장
  loginForm.classList.add(HIDDEN_CLASSNAME); // 로그인 폼 숨기기
  paintGreetings(username); // paintGreetings 함수 호출
}

function paintGreetings(username) {
  greeting.innerText = `hello ${username}`; //h1 요소에 인사말 추가
  greeting.classList.remove(HIDDEN_CLASSNAME); //h1 요소의 hidden 클래스 제거
}

const savedUsername = localStorage.getItem(USERNAME_KEY); //savedUsername에 로컬 스토리지에서 가져온 값 저장
console.log(savedUsername); //savedUsername에 저장된 값 콘솔에 출력

// savedUsername이 null이면 로그인 폼을 보여줌
if (savedUsername === null) {
  loginForm.addEventListener("submit", onLoginSubmit); // 로그인 폼 제출 이벤트 리스너 추가
  loginForm.classList.remove(HIDDEN_CLASSNAME); //로그인 폼에 있는 hidden 클래스 제거
} else {
  paintGreetings(savedUsername); // paintGreetings 함수 호출
}
