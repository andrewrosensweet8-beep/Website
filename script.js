const chatWindow = document.getElementById('chatWindow');
const chatForm = document.getElementById('chatForm');
const chatInput = document.getElementById('chatInput');
const themeToggle = document.getElementById('themeToggle');

function addMessage(text, cls) {
  const el = document.createElement('div');
  el.className = `msg ${cls}`;
  el.textContent = text;
  chatWindow.appendChild(el);
  chatWindow.scrollTop = chatWindow.scrollHeight;
}

chatForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const message = chatInput.value.trim();
  if (!message) return;
  addMessage(`You: ${message}`, 'user');

  const responses = [
    'Nice! Want to play a game next?',
    'Cool thought. Ask for an AI idea too!',
    'I can help you plan a fun night.',
    'Check the sports card for live updates.'
  ];
  const reply = responses[Math.floor(Math.random() * responses.length)];
  setTimeout(() => addMessage(`Hub Bot: ${reply}`, 'bot'), 300);
  chatInput.value = '';
});

let secret = Math.floor(Math.random() * 20) + 1;
const gameForm = document.getElementById('gameForm');
const guessInput = document.getElementById('guessInput');
const gameMessage = document.getElementById('gameMessage');
const resetGame = document.getElementById('resetGame');

gameForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const guess = Number(guessInput.value);
  if (guess === secret) {
    gameMessage.textContent = `🎉 Correct! The number was ${secret}.`;
  } else if (guess < secret) {
    gameMessage.textContent = 'Too low. Try again!';
  } else {
    gameMessage.textContent = 'Too high. Try again!';
  }
});

resetGame.addEventListener('click', () => {
  secret = Math.floor(Math.random() * 20) + 1;
  gameMessage.textContent = 'Game reset. New number picked!';
  guessInput.value = '';
});

const ideas = [
  'Host a trivia match with friends and keep score in the sports card.',
  'Watch one episode of a new series and review it in chat.',
  'Use AI to draft a weekend plan, then play one mini-game.',
  'Pick a team to follow tonight and track their stats live.'
];

const ideaBtn = document.getElementById('ideaBtn');
const ideaOutput = document.getElementById('ideaOutput');

ideaBtn.addEventListener('click', () => {
  const randomIdea = ideas[Math.floor(Math.random() * ideas.length)];
  ideaOutput.textContent = randomIdea;
});

themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('light');
});
