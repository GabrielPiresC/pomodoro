const bells = new Audio("./sounds/bell.wav");
const music = new Audio("./sounds/rain.wav");
music.loop = true;
const startBtn = document.querySelector(".btn-start");
const session = document.querySelector(".minutes");
const pauseBtn = document.querySelector(".btn-pause");
const resetBtn = document.querySelector(".btn-reset");
const minutesElement = document.querySelector(".minutes");
const secondsElement = document.querySelector(".seconds");
const plusBtn = document.querySelector(".btn-plus");
const minusBtn = document.querySelector(".btn-minus");
const plusSecBtn = document.querySelector(".btn-sec-plus");
const minusSecBtn = document.querySelector(".btn-sec-minus");

let myInterval;
let state = true;
let totalSeconds;
let isPaused = false;

//-------contagem regressiva

const updateSeconds = () => {
  const minuteDiv = document.querySelector(".minutes");
  const secondDiv = document.querySelector(".seconds");

  totalSeconds--;

  let minutesLeft = Math.floor(totalSeconds / 60);
  let secondsLeft = totalSeconds % 60;

  if (secondsLeft < 10) {
    secondDiv.textContent = "0" + secondsLeft;
  } else {
    secondDiv.textContent = secondsLeft;
  }

  minuteDiv.textContent = minutesLeft;

  if (minutesLeft === 0 && secondsLeft === 0) {
    music.pause();
    music.currentTime = 0;
    bells.play();
    clearInterval(myInterval);
    state = true;
    isPaused = false;
  }
};

//-------contagem regressiva/mensagem/botão iniciar

const appTimer = () => {
  const sessionAmount = parseInt(session.textContent);

  if (state) {
    state = false;

    totalSeconds = sessionAmount * 60;

    myInterval = setInterval(updateSeconds, 1000);
    music.play();
  } else {
    alert("A sessão já foi iniciada.");
  }
};

startBtn.addEventListener("click", appTimer);

//-------botão pause

const pauseTimer = () => {
  if (isPaused) {
    myInterval = setInterval(updateSeconds, 1000)
    isPaused = false
    music.play()
  } else {
    clearInterval(myInterval)
    isPaused = true
    music.pause()
  }
}

pauseBtn.addEventListener("click", pauseTimer)

//-------botão reset

const resetTimer = () => {
  clearInterval(myInterval)

  totalSeconds = 1500

  minutesElement.innerText = 25
  secondsElement.innerText = "00"

  state = true
  isPaused = false
  music.pause()
  music.currentTime = 0
}

resetBtn.addEventListener("click", resetTimer)

//-------botão diminuir minutos

const decreaseMinutes = () => {
  if (state === false) {
    return;
  }
  let currentMinutes = parseInt(session.textContent);
  if (currentMinutes <= 1) {
    return;
  }
  currentMinutes--;
  session.textContent = currentMinutes;
}

minusBtn.addEventListener("click", decreaseMinutes)

//-------botão aumentar minutos

const increaseMinutes = () => {
  if (state === false) {
    return;
  }
  let currentMinutes = parseInt(session.textContent);
  if (currentMinutes >= 60) {
    return;
  }
  currentMinutes++;
  session.textContent = currentMinutes;
}

plusBtn.addEventListener("click", increaseMinutes)

//-------botão aumentar segundos

const increaseSeconds = () => {
  if (state === false) {
    return;
  }
  let currentSeconds = parseInt(secondsElement.textContent);
  let currentMinutes = parseInt(minutesElement.textContent);
  if (currentSeconds === 59) {
    secondsElement.textContent = "00";
    currentMinutes++;
    session.textContent = currentMinutes;
  } else {
    currentSeconds++;
    if (currentSeconds < 10) {
      secondsElement.textContent = "0" + currentSeconds;
    } else {
      secondsElement.textContent = currentSeconds;
    }
  }
}

plusSecBtn.addEventListener("click", increaseSeconds)

//-------botão diminuir segundos

const decreaseSeconds = () => {
  if (state === false) {
    return;
  }
  let currentSeconds = parseInt(secondsElement.textContent);
  let currentMinutes = parseInt(minutesElement.textContent);
  if (
  currentMinutes === 1
  &&
  currentSeconds === 0
) {
  return;
}
  if (currentSeconds === 0) {
    secondsElement.textContent = "59";
    currentMinutes--;
    minutesElement.textContent = currentMinutes;
  } else {
    currentSeconds--;
    if (currentSeconds < 10) {
      secondsElement.textContent = "0" + currentSeconds;
    } else {
      secondsElement.textContent = currentSeconds;
    }
  }
}

minusSecBtn.addEventListener("click", decreaseSeconds)