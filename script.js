// Smooth scroll
document.querySelectorAll('nav ul li a').forEach(anchor => {
    anchor.addEventListener('click', e => {
        e.preventDefault();
        document.querySelector(anchor.getAttribute('href')).scrollIntoView({ behavior:'smooth' });
    });
});

// Card flip
document.querySelectorAll('.card').forEach(card => {
    card.addEventListener('click', () => card.classList.toggle('flipped'));
});

// Dark mode toggle
const darkToggle = document.getElementById('darkModeToggle');
darkToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    darkToggle.innerHTML = document.body.classList.contains('dark') ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
});

// Search filter
const searchInput = document.getElementById('searchInput');
const cards = document.querySelectorAll('.card');
searchInput.addEventListener('keyup', () => {
    const filter = searchInput.value.toLowerCase();
    cards.forEach(card => card.style.display = card.dataset.title.toLowerCase().includes(filter) ? 'flex' : 'none');
});

// Scroll fade-in
const sections = document.querySelectorAll('.section');
const fadeIn = () => sections.forEach(sec => {
    if(sec.getBoundingClientRect().top < window.innerHeight - 100) sec.classList.add('fade-in');
});
window.addEventListener('scroll', fadeIn);
window.addEventListener('load', fadeIn);

// Modal multimedia
const modal = document.getElementById('infoModal');
const modalTitle = document.getElementById('modalTitle');
const modalText = document.getElementById('modalText');
const modalImg = document.getElementById('modalImg');
const modalVideo = document.getElementById('modalVideo');
const modalClose = document.querySelector('.modal .close');

document.querySelectorAll('.moreBtn').forEach(btn => {
    btn.addEventListener('click', () => {
        modalTitle.textContent = btn.dataset.title;
        modalText.textContent = btn.dataset.text;
        modalImg.src = btn.dataset.img;
        if(btn.dataset.video){
            modalVideo.src = btn.dataset.video;
            modalVideo.style.display = 'block';
        } else {
            modalVideo.style.display = 'none';
        }
        modal.style.display = 'block';
    });
});

modalClose.addEventListener('click', () => { modal.style.display = 'none'; modalVideo.pause(); });
window.addEventListener('click', e => { if(e.target == modal){ modal.style.display = 'none'; modalVideo.pause(); } });
