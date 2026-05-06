const time = document.querySelector('.time');
const hours = time.querySelector('.hours');
const minutes = time.querySelector('.minutes');
const seconds = time.querySelector('.seconds');
const date = document.querySelector('.date');

function setTime() {
    const now = new Date();
    seconds.innerText = String(now.getSeconds()).padStart(2, '0');
    minutes.innerText = String(now.getMinutes()).padStart(2, '0');
    hours.innerText = String(now.getHours()).padStart(2, '0');
    date.innerText = now.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

    // hours.innerText = now.toLocaleTimeString('en-US', { hour12: false });
    // date.innerText = now.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
}

setTime();
setInterval(setTime, 1000);