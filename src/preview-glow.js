(() => {
  const glowTargets = ['.metric-card', '.contact-grid span', '.timeline div', '.stat', '.project-card', '.strength-card'];
  const gradientPositions = ['80% 55%', '69% 34%', '8% 6%', '41% 38%', '86% 85%', '82% 18%', '51% 4%'];
  const gradientKeys = ['--gradient-one', '--gradient-two', '--gradient-three', '--gradient-four', '--gradient-five', '--gradient-six', '--gradient-seven'];
  const colors = ['#ff3b2f', '#ff8a7f', '#fff2f0'];
  const colorMap = [0, 1, 2, 0, 1, 2, 1];

  function applyVars(card) {
    card.classList.add('border-glow-card');
    card.style.setProperty('--card-bg', '#120F17');
    card.style.setProperty('--edge-sensitivity', '30');
    card.style.setProperty('--border-radius', '28px');
    card.style.setProperty('--glow-padding', '40px');
    card.style.setProperty('--cone-spread', '25');
    card.style.setProperty('--fill-opacity', '.5');
    card.style.setProperty('--glow-color', 'hsl(4deg 100% 60% / 100%)');
    card.style.setProperty('--glow-color-60', 'hsl(4deg 100% 60% / 60%)');
    card.style.setProperty('--glow-color-50', 'hsl(4deg 100% 60% / 50%)');
    card.style.setProperty('--glow-color-40', 'hsl(4deg 100% 60% / 40%)');
    card.style.setProperty('--glow-color-30', 'hsl(4deg 100% 60% / 30%)');
    card.style.setProperty('--glow-color-20', 'hsl(4deg 100% 60% / 20%)');
    card.style.setProperty('--glow-color-10', 'hsl(4deg 100% 60% / 10%)');
    gradientKeys.forEach((key, index) => {
      card.style.setProperty(key, `radial-gradient(at ${gradientPositions[index]}, ${colors[colorMap[index]]} 0px, transparent 50%)`);
    });
    card.style.setProperty('--gradient-base', `linear-gradient(${colors[0]} 0 100%)`);
    if (!card.querySelector(':scope > .edge-light')) {
      const edgeLight = document.createElement('span');
      edgeLight.className = 'edge-light';
      card.prepend(edgeLight);
    }
  }

  function updateGlow(event) {
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const dx = x - cx;
    const dy = y - cy;
    const kx = dx !== 0 ? cx / Math.abs(dx) : Infinity;
    const ky = dy !== 0 ? cy / Math.abs(dy) : Infinity;
    const edge = Math.min(Math.max(1 / Math.min(kx, ky), 0), 1);
    let angle = Math.atan2(dy, dx) * (180 / Math.PI) + 90;
    if (angle < 0) angle += 360;
    card.style.setProperty('--edge-proximity', `${(edge * 100).toFixed(3)}`);
    card.style.setProperty('--cursor-angle', `${angle.toFixed(3)}deg`);
  }

  document.querySelectorAll(glowTargets.join(',')).forEach((card) => {
    applyVars(card);
    card.addEventListener('pointermove', updateGlow);
  });
})();
