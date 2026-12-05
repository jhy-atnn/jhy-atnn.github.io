'use strict';

const activitiesGrid = document.getElementById('activitiesGrid');
const storyQrTemplate = document.getElementById('storyQrTemplate');

if (activitiesGrid && storyQrTemplate) {
    activitiesGrid.querySelectorAll('a.activity-story[href]').forEach((link) => {
        const story = storyQrTemplate.content.firstElementChild.cloneNode(true);
        const front = story.querySelector('.story-front');
        const back = story.querySelector('.story-back');
        const showQr = story.querySelector('.story-qr-toggle');
        const showStory = story.querySelector('.story-back-toggle');
        const qrImage = story.querySelector('.story-qr-image');
        const qrStatus = story.querySelector('.story-qr-status');
        const title = link.querySelector('.story-content strong')?.textContent.trim() || 'Activity';
        const image = link.querySelector('.story-art img');
        const qrColor = /^[\da-f]{6}$/i.test(link.dataset.qrColor || '')
            ? link.dataset.qrColor
            : '102d56';

        showQr.setAttribute('aria-label', `Show ${title} QR code`);
        showStory.setAttribute('aria-label', `Flip ${title} back to story`);
        qrImage.alt = `QR code for ${title}`;
        back.querySelector('strong').textContent = title;
        back.querySelector('.story-back-link').href = link.href;
        if (image?.getAttribute('src')) {
            back.querySelector('.story-back-image').src = image.src;
        }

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
            qrImage.removeAttribute('src');
            qrStatus.textContent = 'QR code unavailable. Use the website link below.';
        });

        showQr.addEventListener('click', () => {
            if (!qrImage.getAttribute('src')) {
                const params = new URLSearchParams({
                    data: link.href,
                    size: '300x300',
                    color: qrColor,
                    bgcolor: 'ffffff',
                    qzone: '4'
                });
                qrStatus.textContent = 'Loading QR code...';
                qrImage.src = `https://api.qrserver.com/v1/create-qr-code/?${params}`;
            }
            flip(true);
        });

        showStory.addEventListener('click', () => flip(false));
        link.replaceWith(story);
        front.prepend(link);
    });
}
