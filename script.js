// 1. Konfigurasi Particles.js
particlesJS("particles-js", {
    "particles": {
        "number": { "value": 80 },
        "color": { "value": "#6366f1" },
        "shape": { "type": "circle" },
        "opacity": { "value": 0.5 },
        "size": { "value": 3 },
        "line_linked": {
            "enable": true,
            "distance": 150,
            "color": "#6366f1",
            "opacity": 0.4,
            "width": 1
        },
        "move": {
            "enable": true,
            "speed": 2,
            "direction": "none",
            "out_mode": "out"
        }
    },
    "interactivity": {
        "detect_on": "canvas",
        "events": {
            "onhover": { "enable": true, "mode": "repulse" },
            "onclick": { "enable": true, "mode": "push" },
            "resize": true
        }
    },
    "retina_detect": true
});

document.addEventListener('DOMContentLoaded', function () {
    
    // 2. Inisialisasi Swiper Slider (Manual Klik Panah)
    const swiper = new Swiper('.certificate-slider', {
        loop: true,
        slidesPerView: 1,
        spaceBetween: 30,
        speed: 800, 
        grabCursor: true,
        
        // Autoplay dimatikan sesuai permintaan (hanya geser jika diklik)
        autoplay: false,

        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },

        pagination: {
            el: '.swiper-pagination',
            clickable: true,
            dynamicBullets: true,
        },

        breakpoints: {
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
        }
    });

    // 3. Logika Pop-up Lightbox Sertifikat
    const lightbox = document.getElementById('cert-lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const closeBtn = document.querySelector('.lightbox-close');
    const certLinks = document.querySelectorAll('.cert-link');

    // Buka Pop-up
    certLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault(); 
            const imgUrl = this.getAttribute('href');
            const captionText = this.nextElementSibling ? this.nextElementSibling.textContent : "";

            lightboxImg.src = imgUrl;
            lightboxCaption.textContent = captionText;
            lightbox.style.display = "block";
            document.body.style.overflow = 'hidden'; // Kunci scroll saat pop-up buka
        });
    });

    // Tutup Pop-up (Klik Tanda Silang)
    closeBtn.addEventListener('click', closeLightbox);

    // Tutup Pop-up (Klik di area hitam)
    lightbox.addEventListener('click', function(e) {
        if (e.target === this) closeLightbox();
    });

    // Tutup Pop-up (Tekan tombol Esc)
    document.addEventListener('keydown', function(e) {
        if (e.key === "Escape") closeLightbox();
    });

    function closeLightbox() {
        lightbox.style.display = "none";
        document.body.style.overflow = 'auto'; // Aktifkan scroll lagi
    }

    // 4. Smooth Scroll untuk Navigasi
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // 5. Inisialisasi AOS
    AOS.init({
        duration: 1000,
        once: true,
        offset: 100
    });
});

document.addEventListener('DOMContentLoaded', function () {
    
    // --- LOGIKA HAMBURGER MENU ---
    const menuToggle = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');

    menuToggle.addEventListener('click', function() {
        menuToggle.classList.toggle('is-active');
        navLinks.classList.toggle('active');
    });

    // Tutup menu saat salah satu link diklik (agar tidak menutupi layar)
    document.querySelectorAll('.nav-links a').forEach(n => n.addEventListener('click', () => {
        menuToggle.classList.remove('is-active');
        navLinks.classList.remove('active');
    }));

    // --- LOGIKA POP-UP LIGHTBOX ---
    const lightbox = document.getElementById('cert-lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const closeBtn = document.querySelector('.lightbox-close');
    const certLinks = document.querySelectorAll('.cert-link');

    certLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault(); 
            const imgUrl = this.getAttribute('href');
            const captionText = this.nextElementSibling ? this.nextElementSibling.textContent : "";

            lightboxImg.src = imgUrl;
            lightboxCaption.textContent = captionText;
            lightbox.style.display = "flex"; // Gunakan flex agar gambar di tengah
            lightbox.style.alignItems = "center";
            lightbox.style.justifyContent = "center";
            lightbox.style.flexDirection = "column";
            document.body.style.overflow = 'hidden'; 
        });
    });

    function closeLightbox() {
        lightbox.style.display = "none";
        document.body.style.overflow = 'auto'; 
    }

    closeBtn.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });

    // --- KONFIGURASI SWIPER (RESPONSIVE) ---
    const swiper = new Swiper('.certificate-slider', {
        loop: true,
        spaceBetween: 20,
        pagination: { el: '.swiper-pagination', clickable: true },
        navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' },
        breakpoints: {
            // HP
            320: { slidesPerView: 1 },
            // Tablet
            768: { slidesPerView: 2 },
            // Desktop
            1024: { slidesPerView: 3 }
        }
    });

    AOS.init({ duration: 1000, once: true });
});

