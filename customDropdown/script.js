const dropdown = document.querySelector('.dropdown');
const selected = dropdown.querySelector('.dropdown-selected');
const list = dropdown.querySelector('.dropdown-list');
const items = dropdown.querySelectorAll('.dropdown-list li');

// Toggle open/close
selected.addEventListener('click', () => {
  list.style.display = list.style.display === 'block' ? 'none' : 'block';
});

// Select item
items.forEach(item => {
  item.addEventListener('click', () => {
    selected.textContent = item.textContent;

    items.forEach(i => i.classList.remove('selected'));
    item.classList.add('selected');

    list.style.display = 'none';
  });
});

// Close when clicking outside
document.addEventListener('click', (e) => {
  if (!dropdown.contains(e.target)) {
    list.style.display = 'none';
  }
});