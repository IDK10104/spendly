// main.js — students will add JavaScript here as features are built

// Video modal
const VIDEO_ID = '0e3GPea1Tyg'; // MrBeast – Squid Game In Real Life
const modal    = document.getElementById('video-modal');
const iframe   = document.getElementById('modal-iframe');
const openBtn  = document.getElementById('see-how-btn');
const closeBtn = document.getElementById('modal-close');

function openModal() {
    iframe.src = `https://www.youtube.com/embed/${VIDEO_ID}?autoplay=1`;
    modal.classList.add('active');
}

function closeModal() {
    modal.classList.remove('active');
    iframe.src = '';
}

if (openBtn)  openBtn.addEventListener('click', e => { e.preventDefault(); openModal(); });
if (closeBtn) closeBtn.addEventListener('click', closeModal);
if (modal)    modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
