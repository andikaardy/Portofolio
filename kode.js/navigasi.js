/* FILE: js/navbar.js */

const navbar = document.getElementById('navbar');

// Pastikan elemen navbar ada sebelum menjalankan kode
if (navbar) {
    window.addEventListener('scroll', () => {
        // Cek posisi scroll
        // Jika scroll lebih dari 50px ke bawah
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled'); // Tambah kelas (Jadi Kotak Nempel)
        } else {
            navbar.classList.remove('scrolled'); // Hapus kelas (Jadi Kapsul Melayang)
        }
    });
}


/* --- LOGIKA HAMBURGER MENU MOBILE --- */
const hamburger = document.getElementById('hamburgerBtn');
const mobileMenu = document.getElementById('mobileMenu');
const mobileLinks = document.querySelectorAll('.m-link, .m-btn'); // Link di dalam menu

if (hamburger && mobileMenu) {
    
    // 1. Saat tombol hamburger diklik
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active'); // Animasi jadi X
        mobileMenu.classList.toggle('active'); // Menu turun
    });

    // 2. Saat salah satu menu diklik, tutup overlay otomatis
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            mobileMenu.classList.remove('active');
        });
    });
}