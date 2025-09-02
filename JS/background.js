const image = ["chunsic.jpeg", "yang.jpeg", "yeejin.jpeg"]; //배경이미지 배열에 저장

const chosenImage = image[Math.floor(Math.random() * image.length)]; //배열에서 랜덤으로 이미지 선택

const bgImage = document.createElement("img"); // 

bgImage.src = `img/${chosenImage}`;

console.log(bgImage);

document.body.appendChild(bgImage);
