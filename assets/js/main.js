const menuBtn = document.getElementById('menuBtn');
const drawerMenu = document.getElementById('drawerMenu');

if (menuBtn && drawerMenu) {
  menuBtn.addEventListener('click', () => {
    drawerMenu.classList.toggle('open');
  });
}

// Laboratory genre filter
const genreButtons = document.querySelectorAll('.genre-btn');
const filterCards = document.querySelectorAll('[data-tags]');

if (genreButtons.length > 0 && filterCards.length > 0) {
  genreButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const selected = btn.dataset.genre;
      genreButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      filterCards.forEach((card) => {
        if (selected === 'all') {
          card.style.display = '';
        } else {
          const tags = (card.dataset.tags || '').split(',');
          card.style.display = tags.includes(selected) ? '' : 'none';
        }
      });
    });
  });
}
