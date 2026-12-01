'use strict';

document.querySelectorAll('.story-flip').forEach((story) => {
    const front = story.querySelector('.story-front');
    const back = story.querySelector('.story-back');
    const showQr = story.querySelector('.story-qr-toggle');
    const showStory = story.querySelector('.story-back-toggle');
    const link = front.querySelector('.activity-story');
    const qrImage = back.querySelector('.story-qr-image');
    const qrStatus = back.querySelector('.story-qr-status');

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        story.classList.add('reduce-motion');
    }

    function flip(showBack) {
        story.classList.toggle('is-flipped', showBack);
        front.inert = showBack;
        back.inert = !showBack;
        front.setAttribute('aria-hidden', String(showBack));
        back.setAttribute('aria-hidden', String(!showBack));
        (showBack ? showStory : showQr).focus();
    }

    qrImage.addEventListener('load', () => {
        qrImage.classList.add('is-loaded');
        qrStatus.hidden = true;
    });

    qrImage.addEventListener('error', () => {
        qrStatus.textContent = 'QR code unavailable. Use the website link below.';
    });

    showQr.addEventListener('click', () => {
        if (!qrImage.src) {
            const params = new URLSearchParams({
                data: link.href,
                size: '300x300',
                color: story.dataset.qrColor,
                bgcolor: 'ffffff',
                qzone: '4'
            });
            qrImage.src = `https://api.qrserver.com/v1/create-qr-code/?${params}`;
        }
        flip(true);
    });

    showStory.addEventListener('click', () => flip(false));
    showQr.hidden = false;
});
