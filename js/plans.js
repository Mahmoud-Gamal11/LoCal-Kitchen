// plans.js
document.querySelectorAll('.btn-select').forEach(btn => {
  btn.addEventListener('click', () => {
    const plan = btn.closest('.plan-card').dataset.plan;
    alert(`Selected: ${plan.replace('-', ' ')} plan!`);
  });
});