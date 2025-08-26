'use strict';

// Selecting the Participating DOM Elements and storing them as variables
const timerEl = document.querySelector('#timer');

const startBtnEl = document.querySelector('#start');
const stopBtnEl = document.querySelector('#stop');
const resetBtnEl = document.querySelector('#reset');

// Declaring the internal (state) variable
let timeLeft = 1500;

function formatTime(timeInSeconds) {
  const minutes = Math.floor(timeInSeconds / 60);
  const seconds = timeInSeconds % 60;

  const formattedMinutes = minutes < 10 ? '0' + minutes : minutes;
  const formattedSeconds = seconds < 10 ? '0' + seconds : seconds;

  return `${formattedMinutes}:${formattedSeconds}`;
}

// The start functionlaity ‼️‼️
startBtnEl.addEventListener('click', () => {
  const myIntervalID = setInterval(() => {
    timeLeft--;

    const formattedTimeLeft = formatTime(timeLeft);
    timerEl.textContent = formattedTimeLeft;

    if (timeLeft === 0) {
      clearInterval(myIntervalID);
      alert("Time's up!");
    }
  }, 1000);

  startBtnEl.disabled = true;

  // The stop functionality ‼️‼️
  stopBtnEl.addEventListener('click', () => {
    clearInterval(myIntervalID);
    startBtnEl.disabled = false;
  });

  // The reset functionality ‼️‼️
  resetBtnEl.addEventListener('click', () => {
    clearInterval(myIntervalID);
    timeLeft = 1500;
    timerEl.textContent = '25:00';
    startBtnEl.disabled = false;
  });
});

/* // How the built-in Interval Function works...
let baby = 0;

const intervalId = setInterval(() => {
  baby++;
  console.log(`Baby: ${baby}`);

  if (baby === 5) {
    clearInterval(intervalId);
    console.log('Interval function stopped!');
  }
}, 2000); */

/* // How the format time helper function works...
function formatTime(timeInSeconds) {
  const minutes = Math.floor(timeInSeconds / 60);
  const seconds = timeInSeconds % 60;
  const unformattedMinutes = timeInSeconds / 60;

  // formattedTime = timeInSeconds
  // return minutes
  // return seconds
  // return unformattedMinutes;
  return `${minutes}:${seconds}`;
}
console.log(formatTime(185));

// console.log(5 / 2, 5 % 2); */
