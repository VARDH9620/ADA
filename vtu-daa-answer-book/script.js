// Theme Management
const themeToggle = document.getElementById('theme-toggle');
const htmlEl = document.documentElement;

// Check for saved theme preference, otherwise use dark theme
const savedTheme = localStorage.getItem('theme') || 'dark';
htmlEl.setAttribute('data-theme', savedTheme);

themeToggle.addEventListener('click', () => {
  const currentTheme = htmlEl.getAttribute('data-theme');
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
  htmlEl.setAttribute('data-theme', newTheme);
  localStorage.setItem('theme', newTheme);
});

// State
let currentMod = 'all';
let currentlyExpandedId = null;

// DOM Elements
const qList = document.getElementById('q-list');
const tabBtns = document.querySelectorAll('.tab-btn');

// Initialize
function init() {
  setupTabs();
  renderList();
}

function setupTabs() {
  tabBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const mod = e.target.getAttribute('data-mod');
      if (currentMod === mod) return;
      
      currentMod = mod;
      
      // Update active tab styling
      tabBtns.forEach(b => b.classList.remove('active'));
      e.target.classList.add('active');
      
      // Re-render list
      renderList();
    });
  });
}

function renderList() {
  // Clear currently expanded when filtering
  currentlyExpandedId = null;
  
  const filtered = currentMod === 'all' 
    ? questions 
    : questions.filter(q => q.mod.toString() === currentMod.toString());
  
  if (filtered.length === 0) {
    qList.innerHTML = '<p style="color: var(--text-secondary); text-align: center; padding: 2rem;">No questions found for this module.</p>';
    return;
  }
  
  qList.innerHTML = filtered.map((q, index) => `
    <div class="q-card" id="card-${q.id}" style="animation-delay: ${Math.min(index * 0.05, 0.5)}s">
      <div class="q-header" onclick="toggleCard(${q.id})">
        <span class="q-num">Q${q.id}</span>
        <h2 class="q-text">${q.title}</h2>
        <i class="ti ti-chevron-down q-icon"></i>
      </div>
      <div class="q-body-wrapper">
        <div class="q-body-inner">
          <div class="ans-content">
            ${q.answer}
          </div>
        </div>
      </div>
    </div>
  `).join('');
}

window.toggleCard = function(id) {
  const card = document.getElementById(`card-${id}`);
  const isExpanded = card.classList.contains('expanded');
  
  // Optional: Auto-close previously expanded card
  if (currentlyExpandedId && currentlyExpandedId !== id) {
    const prevCard = document.getElementById(`card-${currentlyExpandedId}`);
    if (prevCard) prevCard.classList.remove('expanded');
  }
  
  if (isExpanded) {
    card.classList.remove('expanded');
    currentlyExpandedId = null;
  } else {
    card.classList.add('expanded');
    currentlyExpandedId = id;
    
    // Smooth scroll if card gets pushed out of view (slight delay to let height animate)
    setTimeout(() => {
      const rect = card.getBoundingClientRect();
      if (rect.bottom > window.innerHeight || rect.top < 0) {
        card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    }, 450);
  }
};

// Start
document.addEventListener('DOMContentLoaded', init);
