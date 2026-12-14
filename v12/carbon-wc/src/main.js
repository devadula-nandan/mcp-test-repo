import './styles.scss';
import '@carbon/web-components/es/components/button/index.js';
import '@carbon/web-components/es/components/select/index.js';

document.getElementById('example-switcher')?.addEventListener('cds-select-selected', (e) => {
  const value = e.detail?.value || e.target?.value;
  if (value) window.location.href = value;
});

document
  .getElementById('test-button')
  ?.addEventListener('click', () => alert('Carbon Web Components v12 works'));
