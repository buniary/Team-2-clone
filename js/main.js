const popup = document.querySelector('#popup');
const popupBtn = popup.querySelector('.close_btn');
const todayBtn = popup.querySelector('#today_btn');

//쿠키확인
const result = document.cookie.includes('popup=todayClose');

//오늘하루 안볼래요 팝업 확인
if(result) {
  popup.style.display = 'none';
} else {
  popup.style.display = 'block';
}

//팝업 닫기
popupBtn.addEventListener('click', () => {
  //닫기 버튼 클릭하면 display none
  popup.style.display = 'none';
  
  if(todayBtn.checked) {
    creatCookie('popup','todayClose', 1);
  } else {
    deleteCookie('popup', 'todayClose', -1);
  }
})

//팝업 쿠키 생성(이름, 값, 기간)
function creatCookie(name, value, due) {
  let today = new Date();
  //set 날짜 생성, get 날짜 추출
  //변수선언된시간.setDate(새로운시간);
  today.setDate(today.getDate() + due);
  //이름=값, 만기일은 필수
  document.cookie = `${name}=${value}; Expires=${today.toUTCString()}`;
}

//팝업 쿠기 삭제
function deleteCookie(name, value, due) {
  let today = new Date();
  today.setDate(today.getDate() + due);

  document.cookie = `${name}=${value}; Expires=${today.toUTCString()}`;
}