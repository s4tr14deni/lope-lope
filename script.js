
function showLove() {
  const text = "Happy Girl Friends 2025, Sayangku Sofia Anggreani 💖";
  const messageDiv = document.getElementById('message');
  let i = 0;
  messageDiv.innerHTML = '';
  messageDiv.style.display = 'block';

  const typing = setInterval(() => {
    messageDiv.innerHTML += text.charAt(i);
    i++;
    if (i > text.length) clearInterval(typing);
  }, 70);
}

// Floating hearts
setInterval(() => {
  const heart = document.createElement('div');
  heart.classList.add('heart');
  heart.style.left = Math.random() * 100 + 'vw';
  heart.style.animationDuration = 4 + Math.random() * 4 + 's';
  document.body.appendChild(heart);
  setTimeout(() => heart.remove(), 8000);
}, 300);

// Try autoplay again on click (some devices block it)
document.addEventListener('click', () => {
  const music = document.getElementById('bg-music');
  music.play();
});
