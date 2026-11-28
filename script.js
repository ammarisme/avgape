const tabs = [...document.querySelectorAll('.landing-tab')];
function selectTab(tab) {
  tabs.forEach(item => {
    const selected = item === tab;
    item.classList.toggle('active', selected);
    item.setAttribute('aria-selected', String(selected));
    item.tabIndex = selected ? 0 : -1;
    document.getElementById(item.getAttribute('aria-controls')).hidden = !selected;
  });
}
tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => selectTab(tab));
  tab.addEventListener('keydown', event => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    const next = tabs[(index + (event.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
    selectTab(next); next.focus();
  });
});
document.getElementById('cv')?.addEventListener('change', event => {
  const file = event.target.files[0];
  document.getElementById('file-name').textContent = file?.name || 'Upload your CV';
  document.getElementById('file-hint').textContent = file ? 'Ready to upload' : 'PDF, DOC or DOCX';
  document.getElementById('file-action').firstChild.textContent = file ? 'Change file ' : 'Choose a file ';
  document.querySelector('.cv-upload').classList.toggle('has-file', Boolean(file));
});
const minutes = document.getElementById('minutes');
const candidates = document.getElementById('candidates');
function updateEstimate() {
  document.getElementById('minutes-value').value = minutes.value;
  document.getElementById('candidates-value').value = candidates.value;
  const hours = Number(minutes.value) * Number(candidates.value) * 20 / 60;
  document.getElementById('hours').textContent = `${Number(hours.toFixed(1))} hours / month`;
}
[minutes, candidates].forEach(input => input.addEventListener('input', updateEstimate));
updateEstimate();
document.querySelectorAll('.journey').forEach(form => form.addEventListener('submit', event => {
  event.preventDefault();
  form.querySelector('.form-message').textContent = 'This form is not connected yet. Please check back soon.';
}));
