document.addEventListener('DOMContentLoaded', () => {
    // 1. Fungsionalitas Theme Toggle (Dark/Light Mode)
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;

    // Cek preferensi yang tersimpan di localStorage
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        body.classList.add('dark-mode');
    }

    themeToggle.addEventListener('click', () => {
        // Toggle class 'dark-mode' pada body
        body.classList.toggle('dark-mode');

        // Simpan preferensi tema ke localStorage
        if (body.classList.contains('dark-mode')) {
            localStorage.setItem('theme', 'dark');
        } else {
            localStorage.setItem('theme', 'light');
        }
    });

    // 2. Simulasi Pengiriman Formulir Kontak
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Mencegah pengiriman formulir secara default

        // Lakukan validasi sederhana di sini jika perlu

        // Tampilkan pesan sukses simulasi
        formStatus.textContent = '✅ Pesan berhasil terkirim!';
        formStatus.style.display = 'block';
        formStatus.style.color = 'var(--secondary-color)';
        formStatus.style.marginTop = '15px';

        // Reset formulir setelah 3 detik
        setTimeout(() => {
            contactForm.reset();
            formStatus.style.display = 'none';
        }, 3000);

    });
});