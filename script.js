const inputs = document.querySelectorAll('.controls input');
const saveBtn = document.querySelector('.save-btn');
const resetBtn = document.querySelector('.reset-btn');
const message = document.querySelector('.message');

function handleUpdate() {
  const suffix = this.dataset.sizing || '';
  document.documentElement.style.setProperty(`--${this.name}`, this.value + suffix);
}

inputs.forEach(input => input.addEventListener('change', handleUpdate));
inputs.forEach(input => input.addEventListener('mousemove', handleUpdate));

function saveSettings() {
  const rootStyles = getComputedStyle(document.documentElement);
  const spacing = rootStyles.getPropertyValue('--spacing').trim();
  const base = rootStyles.getPropertyValue('--base').trim();
  const blur = rootStyles.getPropertyValue('--blur').trim();
  
  localStorage.setItem('spacing', spacing);
  localStorage.setItem('base', base);
  localStorage.setItem('blur', blur);
  
  const messageText = `Settings saved: spacing = ${spacing}, base = ${base}, blur = ${blur}`;
  message.textContent = messageText;
  console.log(messageText);
}

function resetSettings() {
  localStorage.removeItem('spacing');
  localStorage.removeItem('base');
  localStorage.removeItem('blur');
  
  document.documentElement.style.setProperty('--spacing', '10px');
  document.documentElement.style.setProperty('--base', '#ffc600');
  document.documentElement.style.setProperty('--blur', '10px');
  
  inputs.forEach(input => {
    if (input.name === 'spacing') {
      input.value = 10;
    } else if (input.name === 'base') {
      input.value = '#ffc600';
    } else if (input.name === 'blur') {
      input.value = 10; 
    }
  });
  
  const messageText = 'Settings reset to default values.';
  message.textContent = messageText;
  console.log(messageText);
}

// Load saved settings on page load
function loadSettings() {
  const savedSpacing = localStorage.getItem('spacing');
  const savedBase = localStorage.getItem('base');
  const savedBlur = localStorage.getItem('blur');
  
  if (savedSpacing) {
    document.documentElement.style.setProperty('--spacing', savedSpacing);
    const spacingInput = document.querySelector('input[name="spacing"]');
    if (spacingInput) {
      spacingInput.value = savedSpacing.replace('px', '');
    }
  }
  
  if (savedBase) {
    document.documentElement.style.setProperty('--base', savedBase);
    const baseInput = document.querySelector('input[name="base"]');
    if (baseInput) {
      baseInput.value = savedBase;
    }
  }
  
  if (savedBlur) {
    document.documentElement.style.setProperty('--blur', savedBlur);
    const blurInput = document.querySelector('input[name="blur"]');
    if (blurInput) {
      blurInput.value = savedBlur.replace('px', '');
    }
  }
}

// Listen for storage changes from other tabs
window.addEventListener('storage', (e) => {
  if (e.key === 'spacing' || e.key === 'base' || e.key === 'blur') {
    loadSettings(); // Reload settings when another tab changes them
    message.textContent = 'Settings updated from another tab.';
  }
});

saveBtn.addEventListener('click', saveSettings);
resetBtn.addEventListener('click', resetSettings);

// Load settings when page loads
loadSettings();