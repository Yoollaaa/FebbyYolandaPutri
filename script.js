// =======================================================
// EFEK 1: SMOOTH SCROLLING
// =======================================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        if (this.getAttribute('href').length > 1) { 
            e.preventDefault();

            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                // Scroll ke posisi target dikurangi 80px (untuk navbar)
                window.scrollTo({
                    top: targetElement.offsetTop - 80, 
                    behavior: 'smooth'
                });
            }
        }
    });
});


// =======================================================
// EFEK 2: STICKY HEADER (Mengikuti Scroll)
// =======================================================
const header = document.querySelector('.main-header'); // Menggunakan kelas main-header
const navLinks = document.querySelectorAll('.nav-links a');
const sections = document.querySelectorAll('section');


function checkHeaderSticky() {
    // Menghilangkan kelas 'scrolled' di sini, kita akan gunakan CSS position: fixed
    // Namun, kita perlu class untuk memastikan warna berubah jika ada perubahan custom
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
}

function handleActiveNav() {
    const scrollY = window.scrollY;

    sections.forEach(section => {
        // Offset 200px dari atas agar transisi terjadi sebelum bagian benar-benar di puncak
        const sectionTop = section.offsetTop - 200; 
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');

        if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}


// =======================================================
// EFEK 3: REVEAL ON SCROLL & LOAD
// =======================================================

const revealedElements = document.querySelectorAll('.js-reveal');

function handleReveal() {
    const windowHeight = window.innerHeight;
    revealedElements.forEach(el => {
        const elementTop = el.getBoundingClientRect().top;
        if (elementTop < windowHeight - 150) {
            el.classList.add('is-visible');
        }
    });
}

// Tambahkan event listener untuk semua fungsi
window.addEventListener('scroll', checkHeaderSticky);
window.addEventListener('scroll', handleActiveNav);
window.addEventListener('load', handleActiveNav);
window.addEventListener('scroll', handleReveal);
window.addEventListener('load', handleReveal); 
handleReveal();