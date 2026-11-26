const tabs = document.querySelectorAll('.tab');
tabs.forEach((tab) => tab.addEventListener('click', () => {
  tabs.forEach((item) => {
    const selected = item === tab;
    item.classList.toggle('active', selected);
    item.setAttribute('aria-selected', String(selected));
    document.getElementById(item.getAttribute('aria-controls')).hidden = !selected;
  });
}));
document.getElementById('cv')?.addEventListener('change', (event) => {
  document.getElementById('file-name').textContent = event.target.files[0]?.name || 'Choose a file to upload';
});
document.querySelectorAll('.journey').forEach((form) => form.addEventListener('submit', (event) => {
  event.preventDefault();
  form.querySelector('.form-message').textContent = 'This form is not connected yet. Please check back soon.';
}));
