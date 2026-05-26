console.log("DevMetrics Dashboard initialized");
document.querySelectorAll('.team-selector span').forEach(s => {
  s.addEventListener('click', () => {
    document.querySelectorAll('.team-selector span').forEach(x => x.classList.remove('active'));
    s.classList.add('active');
  });
});
