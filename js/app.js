const counter = document.getElementById("projectsCounter");

let count = 0;

const interval = setInterval(() => {

  count++;

  counter.textContent = count;

  if(count >= 25) {
    clearInterval(interval);
  }

}, 80);