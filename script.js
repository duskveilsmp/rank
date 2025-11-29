// ========== Animasi Scroll Navbar Aktif & Sticky Header ==========
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('header nav a');

    // Sticky Header
    header.classList.toggle('sticky', window.scrollY > 100);

    // Active Link
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});


// ========== Accordion untuk Detail Fitur ==========
const accordionHeaders = document.querySelectorAll('.accordion-header');

accordionHeaders.forEach(header => {
    header.addEventListener('click', () => {
        const accordionItem = header.parentElement;
        const isActive = accordionItem.classList.contains('active');

        // Tutup semua accordion item lainnya
        document.querySelectorAll('.accordion-item').forEach(item => {
            item.classList.remove('active');
        });

        // Buka accordion item yang diklik, jika belum aktif
        if (!isActive) {
            accordionItem.classList.add('active');
        }
    });
});

// ========== LOGIKA PROMO JUMAT ==========
document.addEventListener('DOMContentLoaded', () => {
    const promoContent = document.getElementById('promo-content');
    const daysOfWeek = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
    const today = new Date();
    const dayName = daysOfWeek[today.getDay()]; // Mendapatkan nama hari, e.g., "Jumat"

    if (dayName === 'Jumat') {
        // Jika hari Jumat, tampilkan konten promo
        promoContent.innerHTML = `
            <div class="open-promo">
                <p class="sub-heading">Promo berlaku hanya hari ini! Segera dapatkan sebelum kehabisan!</p>
                <div class="promo-tables">
                    <div class="promo-table-wrapper">
                        <h3>📌 ITEM</h3>
                        <table>
                            <thead><tr><th>Item</th><th>Harga</th></tr></thead>
                            <tbody>
                                <tr><td>Star Killer 1</td><td><span class="harga-asli">10.000</span> <span class="harga-diskon">8.000</span></td></tr>
                                <tr><td>AllMax</td><td><span class="harga-asli">150.000</span> <span class="harga-diskon">120.000</span></td></tr>
                            </tbody>
                        </table>
                    </div>
                    <div class="promo-table-wrapper">
                        <h3>💠 DAFTAR HARGA RANK</h3>
                        <table>
                            <thead><tr><th>Rank</th><th>Harga</th></tr></thead>
                            <tbody>
                                <tr><td>⚔️ Hero</td><td><span class="harga-asli">5.000</span> <span class="harga-diskon">4.000</span></td></tr>
                                <tr><td>🔥 Master</td><td><span class="harga-asli">15.000</span> <span class="harga-diskon">12.000</span></td></tr>
                                <tr><td>🌟 Legend</td><td><span class="harga-asli">25.000</span> <span class="harga-diskon">20.000</span></td></tr>
                                <tr><td>⚡ Titan</td><td><span class="harga-asli">35.000</span> <span class="harga-diskon">28.000</span></td></tr>
                                <tr><td>💎 VIP</td><td><span class="harga-asli">45.000</span> <span class="harga-diskon">36.000</span></td></tr>
                                <tr><td>👑 MVP</td><td><span class="harga-asli">50.000</span> <span class="harga-diskon">40.000</span></td></tr>
                                <tr><td>🌌 SIGMA</td><td><span class="harga-asli">150.000</span> <span class="harga-diskon">120.000</span></td></tr>
                            </tbody>
                        </table>
                    </div>
                    <div class="promo-table-wrapper">
                        <h3>💼 KONTRAK BOOK</h3>
                        <table>
                            <thead><tr><th>Tipe</th><th>Harga</th></tr></thead>
                            <tbody>
                                <tr><td>Basic</td><td><span class="harga-asli">15.000</span> <span class="harga-diskon">12.000</span></td></tr>
                                <tr><td>Rere</td><td><span class="harga-asli">25.000</span> <span class="harga-diskon">20.000</span></td></tr>
                                <tr><td>Premium</td><td><span class="harga-asli">35.000</span> <span class="harga-diskon">28.000</span></td></tr>
                                <tr><td>Legend</td><td><span class="harga-asli">45.000</span> <span class="harga-diskon">36.000</span></td></tr>
                                <tr><td>Mythic</td><td><span class="harga-asli">50.000</span> <span class="harga-diskon">40.000</span></td></tr>
                            </tbody>
                        </table>
                    </div>
                    <div class="promo-table-wrapper">
                        <h3>🛡️ DAFTAR HARGA ARMOR SET</h3>
                        <table>
                            <thead><tr><th>Armor Set</th><th>Harga</th></tr></thead>
                            <tbody>
                                <tr><td>Drakness</td><td><span class="harga-asli">50.000</span> <span class="harga-diskon">40.000</span></td></tr>
                                <tr><td>Sigma</td><td><span class="harga-asli">65.000</span> <span class="harga-diskon">52.000</span></td></tr>
                                <tr><td>Hunter</td><td><span class="harga-asli">75.000</span> <span class="harga-diskon">60.000</span></td></tr>
                                <tr><td>MVP+</td><td><span class="harga-asli">85.000</span> <span class="harga-diskon">68.000</span></td></tr>
                                <tr><td>MVP++</td><td><span class="harga-asli">100.000</span> <span class="harga-diskon">80.000</span></td></tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        `;
    } else {
        // Jika bukan Jumat, tampilkan pesan penutupan dan countdown
        promoContent.innerHTML = `
            <div class="closed-promo">
                <h3> Promo Sedang Tutup </h3>
                <p>Wah, promo diskon 20% hanya berlaku setiap hari <strong>Jumat</strong>.</p>
                <p>Tenang, promo akan segera dibuka lagi dalam:</p>
                <div id="countdown">Memuat...</div>
            </div>
        `;

        // Fungsi untuk menghitung mundur ke Jumat berikutnya
        function updateCountdown() {
            const now = new Date();
            const currentDay = now.getDay(); 
            
            let daysUntilFriday = (5 - currentDay + 7) % 7;
            const nextFriday = new Date(now);
            nextFriday.setDate(now.getDate() + daysUntilFriday);
            nextFriday.setHours(0, 0, 0, 0); 

            const timeDiff = nextFriday.getTime() - now.getTime();
            
            if (timeDiff > 0) {
                const days = Math.floor(timeDiff / (1000 * 60 * 60 * 24));
                const hours = Math.floor((timeDiff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
                const minutes = Math.floor((timeDiff % (1000 * 60 * 60)) / (1000 * 60));
                const seconds = Math.floor((timeDiff % (1000 * 60)) / 1000);

                document.getElementById('countdown').innerHTML = `${days} Hari : ${hours} Jam : ${minutes} Menit : ${seconds} Detik`;
            } else {
                document.getElementById('countdown').innerHTML = "Sedang dibuka...";
            }
        }

        setInterval(updateCountdown, 1000);
        updateCountdown(); 
    }
});