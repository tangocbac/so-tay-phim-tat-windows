const searchInput = document.querySelector('#search');
const topicSelect = document.querySelector('#topic');
const clearButton = document.querySelector('#clear');
const status = document.querySelector('[role="status"]');
const empty = document.querySelector('#empty');
const rows = [...document.querySelectorAll('#shortcuts li')];

// Bỏ dấu tiếng Việt và khoảng trắng để tìm "sao chep", "dong the", "ctrlc" đều khớp.
const clean = (s) => s
  .toLowerCase()
  .normalize('NFD')
  .replace(/\p{M}/gu, '')
  .replace(/đ/g, 'd')
  .replace(/[^a-z0-9]/g, '');

function filter() {
  const query = clean(searchInput.value);
  const topic = topicSelect.value;
  let count = 0;
  for (const row of rows) {
    const matchesTopic = !topic || row.dataset.topic === topic;
    const matchesQuery = !query || clean(row.textContent).includes(query);
    row.hidden = !(matchesTopic && matchesQuery);
    if (!row.hidden) count += 1;
  }
  status.textContent = count ? `${count} kết quả` : '0 kết quả';
  empty.hidden = count !== 0;
}

searchInput.addEventListener('input', filter);
topicSelect.addEventListener('change', filter);
clearButton.addEventListener('click', () => {
  searchInput.value = '';
  topicSelect.value = '';
  filter();
  searchInput.focus();
});

filter();
