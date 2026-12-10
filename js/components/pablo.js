const pabloMascot = document.getElementById('pablo-mascot');
const pabloPupilLeft = document.getElementById('pablo-pupil-left');
const pabloPupilRight = document.getElementById('pablo-pupil-right');

if (pabloMascot && pabloPupilLeft && pabloPupilRight) {
    let pupilX = 0;
    let pupilY = 0;
    let targetX = 0;
    let targetY = 0;

    window.addPabloPointerListener = () => {
        window.addEventListener('pointermove', event => {
            const rect = pabloMascot.getBoundingClientRect();
            const dx = event.clientX - (rect.left + rect.width / 2);
            const dy = event.clientY - (rect.top + rect.height / 2);
            const distance = Math.max(1, Math.hypot(dx, dy));
            targetX = Math.max(-8, Math.min(8, dx / distance * 8));
            targetY = Math.max(-8, Math.min(8, dy / distance * 8));
        });
    };

    window.setPabloMood = (mood, returnDelay = 3000) => {
        pabloMascot.classList.remove('is-win', 'is-loss');
        if (mood === 'win') pabloMascot.classList.add('is-win');
        if (mood === 'loss') pabloMascot.classList.add('is-loss');
        if (returnDelay > 0) {
            window.clearTimeout(window.pabloMoodTimer);
            window.pabloMoodTimer = window.setTimeout(() => {
                pabloMascot.classList.remove('is-win', 'is-loss');
            }, returnDelay);
        }
    };

    function updatePabloPupils() {
        pupilX += (targetX - pupilX) * 0.15;
        pupilY += (targetY - pupilY) * 0.15;
        const transform = `translate(${pupilX.toFixed(2)}px, ${pupilY.toFixed(2)}px)`;
        pabloPupilLeft.style.transform = transform;
        pabloPupilRight.style.transform = transform;
        requestAnimationFrame(updatePabloPupils);
    }

    window.addPabloPointerListener();
    requestAnimationFrame(updatePabloPupils);

    const upgradeResult = document.getElementById('upgrade-result');
    if (upgradeResult) {
        new MutationObserver(() => {
            if (upgradeResult.classList.contains('win')) window.setPabloMood('win');
            if (upgradeResult.classList.contains('lose')) window.setPabloMood('loss');
        }).observe(upgradeResult, { attributes: true, attributeFilter: ['class'] });
    }

    const resultsContainer = document.getElementById('results-container');
    if (resultsContainer) {
        new MutationObserver(() => {
            if (resultsContainer.children.length > 0) window.setPabloMood('win');
        }).observe(resultsContainer, { childList: true });
    }
}
