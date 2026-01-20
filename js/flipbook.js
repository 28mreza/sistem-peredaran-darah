// ==========================================
// FLIPBOOK MODULE - Interactive Material Book
// ==========================================

const FlipbookModule = (function() {
    // Flipbook content data
    const pages = [
        {
            title: "Selamat Datang!",
            content: `
                <div class="welcome-page">
                    <div class="welcome-icon">❤️</div>
                    <h2>Sistem Peredaran Darah</h2>
                    <p class="welcome-subtitle">Mari belajar tentang sistem yang luar biasa ini!</p>
                    <div class="welcome-quote">
                        <p>"Jantung adalah mesin kehidupan yang bekerja tanpa henti untuk kita."</p>
                    </div>
                </div>
            `
        },
        {
            title: "Apa itu Sistem Peredaran Darah?",
            content: `
                <h2>🔴 Apa itu Sistem Peredaran Darah?</h2>
                <p><strong>Sistem peredaran darah</strong> adalah sistem organ yang berfungsi untuk mengedarkan darah ke seluruh tubuh. Sistem ini juga disebut <strong>sistem kardiovaskular</strong>.</p>
                
                <h3>Fungsi Utama:</h3>
                <ul>
                    <li>🫁 Mengedarkan oksigen dari paru-paru ke seluruh tubuh</li>
                    <li>🍎 Mengedarkan nutrisi dari usus ke sel-sel tubuh</li>
                    <li>♻️ Mengangkut karbon dioksida ke paru-paru untuk dibuang</li>
                    <li>🛡️ Melindungi tubuh dari penyakit melalui sel darah putih</li>
                    <li>🌡️ Membantu mengatur suhu tubuh</li>
                </ul>
                
                <div class="info-box tip">
                    <strong>💡 Tahukah kamu?</strong><br>
                    Dalam satu hari, jantung memompa sekitar 7.500 liter darah!
                </div>
            `
        },
        {
            title: "Organ Peredaran Darah",
            content: `
                <h2>🫀 Organ Peredaran Darah</h2>
                <p>Sistem peredaran darah terdiri dari tiga komponen utama:</p>
                
                <h3>1. Jantung ❤️</h3>
                <p>Jantung adalah organ pemompa darah yang terletak di rongga dada. Ukurannya sebesar kepalan tangan dan beratnya sekitar 300 gram.</p>
                
                <h3>2. Pembuluh Darah 🩸</h3>
                <ul>
                    <li><strong>Arteri:</strong> Membawa darah dari jantung ke seluruh tubuh</li>
                    <li><strong>Vena:</strong> Membawa darah kembali ke jantung</li>
                    <li><strong>Kapiler:</strong> Pembuluh darah kecil tempat pertukaran zat</li>
                </ul>
                
                <h3>3. Darah 💉</h3>
                <p>Darah adalah cairan yang mengalir dalam pembuluh darah, terdiri dari sel darah merah, sel darah putih, keping darah, dan plasma.</p>
            `
        },
        {
            title: "Bagian-bagian Jantung",
            content: `
                <h2>💓 Bagian-bagian Jantung</h2>
                <p>Jantung memiliki 4 ruang utama:</p>
                
                <div class="heart-chambers-grid">
                    <div class="chamber-card chamber-right">
                        <h4>Atrium Kanan</h4>
                        <p>Menerima darah kotor dari seluruh tubuh melalui vena kava.</p>
                    </div>
                    <div class="chamber-card chamber-left">
                        <h4>Atrium Kiri</h4>
                        <p>Menerima darah bersih dari paru-paru melalui vena pulmonalis.</p>
                    </div>
                    <div class="chamber-card chamber-right">
                        <h4>Ventrikel Kanan</h4>
                        <p>Memompa darah kotor ke paru-paru melalui arteri pulmonalis.</p>
                    </div>
                    <div class="chamber-card chamber-left">
                        <h4>Ventrikel Kiri</h4>
                        <p>Memompa darah bersih ke seluruh tubuh melalui aorta.</p>
                    </div>
                </div>
                
                <p><strong>Katup Jantung:</strong> Berfungsi mencegah darah mengalir kembali.</p>
            `
        },
        {
            title: "Peredaran Darah Besar",
            content: `
                <h2>🔄 Peredaran Darah Besar (Sistemik)</h2>
                <p>Peredaran darah besar adalah aliran darah dari jantung ke seluruh tubuh dan kembali ke jantung.</p>
                
                <h3>Urutan Peredaran Darah Besar:</h3>
                <div class="circulation-box">
                    <ol>
                        <li>Ventrikel kiri berkontraksi</li>
                        <li>Darah bersih (kaya O₂) → Aorta</li>
                        <li>Aorta → Arteri → Kapiler seluruh tubuh</li>
                        <li>Pertukaran O₂ dan CO₂ di kapiler</li>
                        <li>Darah kotor (kaya CO₂) → Vena</li>
                        <li>Vena kava → Atrium kanan</li>
                    </ol>
                </div>
                
                <div class="flow-text red">
                    Ventrikel Kiri → Aorta → Seluruh Tubuh → Vena Kava → Atrium Kanan
                </div>
            `
        },
        {
            title: "Peredaran Darah Kecil",
            content: `
                <h2>🫁 Peredaran Darah Kecil (Pulmonal)</h2>
                <p>Peredaran darah kecil adalah aliran darah dari jantung ke paru-paru dan kembali ke jantung.</p>
                
                <h3>Urutan Peredaran Darah Kecil:</h3>
                <div class="circulation-box green">
                    <ol>
                        <li>Ventrikel kanan berkontraksi</li>
                        <li>Darah kotor (kaya CO₂) → Arteri pulmonalis</li>
                        <li>Arteri pulmonalis → Paru-paru</li>
                        <li>Pertukaran CO₂ dan O₂ di alveolus</li>
                        <li>Darah bersih (kaya O₂) → Vena pulmonalis</li>
                        <li>Vena pulmonalis → Atrium kiri</li>
                    </ol>
                </div>
                
                <div class="flow-text green">
                    Ventrikel Kanan → Arteri Pulmonalis → Paru-paru → Vena Pulmonalis → Atrium Kiri
                </div>
            `
        },
        {
            title: "Komponen Darah",
            content: `
                <h2>🩸 Komponen Darah</h2>
                <p>Darah terdiri dari beberapa komponen penting:</p>
                
                <h3>1. Sel Darah Merah (Eritrosit) 🔴</h3>
                <ul>
                    <li>Mengandung hemoglobin untuk mengikat oksigen</li>
                    <li>Berbentuk cakram bikonkaf</li>
                    <li>Diproduksi di sumsum tulang</li>
                </ul>
                
                <h3>2. Sel Darah Putih (Leukosit) ⚪</h3>
                <ul>
                    <li>Melawan kuman dan penyakit</li>
                    <li>Bagian dari sistem imun tubuh</li>
                </ul>
                
                <h3>3. Keping Darah (Trombosit) 🟡</h3>
                <ul>
                    <li>Membantu pembekuan darah</li>
                    <li>Menutup luka pada pembuluh darah</li>
                </ul>
                
                <h3>4. Plasma Darah 💧</h3>
                <ul>
                    <li>Cairan berwarna kekuningan</li>
                    <li>Mengangkut nutrisi, hormon, dan zat sisa</li>
                </ul>
            `
        },
        {
            title: "Golongan Darah",
            content: `
                <h2>🆎 Golongan Darah</h2>
                <p>Golongan darah dibedakan berdasarkan jenis antigen pada permukaan sel darah merah.</p>
                
                <h3>Sistem ABO:</h3>
                <div class="blood-type-grid">
                    <div class="blood-card blood-a">
                        <h4>Golongan A</h4>
                        <p>Antigen A</p>
                    </div>
                    <div class="blood-card blood-b">
                        <h4>Golongan B</h4>
                        <p>Antigen B</p>
                    </div>
                    <div class="blood-card blood-ab">
                        <h4>Golongan AB</h4>
                        <p>Antigen A & B</p>
                    </div>
                    <div class="blood-card blood-o">
                        <h4>Golongan O</h4>
                        <p>Tanpa Antigen</p>
                    </div>
                </div>
                
                <h3>Sistem Rhesus:</h3>
                <ul>
                    <li><strong>Rh+:</strong> Memiliki antigen Rhesus</li>
                    <li><strong>Rh-:</strong> Tidak memiliki antigen Rhesus</li>
                </ul>
            `
        },
        {
            title: "Gangguan Peredaran Darah",
            content: `
                <h2>⚠️ Gangguan Sistem Peredaran Darah</h2>
                
                <h3>1. Anemia</h3>
                <p>Kekurangan sel darah merah atau hemoglobin, menyebabkan tubuh lemas dan pucat.</p>
                
                <h3>2. Hipertensi (Tekanan Darah Tinggi)</h3>
                <p>Tekanan darah di atas normal, dapat merusak pembuluh darah dan jantung.</p>
                
                <h3>3. Hipotensi (Tekanan Darah Rendah)</h3>
                <p>Tekanan darah di bawah normal, menyebabkan pusing dan lemas.</p>
                
                <h3>4. Penyakit Jantung Koroner</h3>
                <p>Penyumbatan pada pembuluh darah jantung akibat lemak.</p>
                
                <h3>5. Varises</h3>
                <p>Pelebaran pembuluh vena, biasanya di kaki.</p>
                
                <div class="info-box warning">
                    <strong>🛡️ Pencegahan:</strong><br>
                    Makan makanan bergizi, olahraga teratur, hindari rokok, dan kelola stres.
                </div>
            `
        },
        {
            title: "Menjaga Kesehatan Jantung",
            content: `
                <h2>💪 Menjaga Kesehatan Jantung</h2>
                <p>Berikut cara menjaga kesehatan sistem peredaran darah:</p>
                
                <h3>🥗 Pola Makan Sehat</h3>
                <ul>
                    <li>Perbanyak sayur dan buah</li>
                    <li>Kurangi makanan berlemak dan garam</li>
                    <li>Minum air putih yang cukup</li>
                </ul>
                
                <h3>🏃 Olahraga Teratur</h3>
                <ul>
                    <li>Minimal 30 menit setiap hari</li>
                    <li>Jalan kaki, berenang, atau bersepeda</li>
                </ul>
                
                <h3>😴 Istirahat Cukup</h3>
                <ul>
                    <li>Tidur 7-8 jam setiap malam</li>
                    <li>Kelola stres dengan baik</li>
                </ul>
                
                <div class="info-box success" style="text-align: center;">
                    <p style="font-size: 1.1rem; font-weight: bold; color: #2e7d32; margin-bottom: 8px;">
                        "Jantung yang sehat adalah kunci hidup yang berkualitas!"
                    </p>
                    <p style="margin-bottom: 0;">🤲 Berdoalah kepada Allah untuk kesehatan</p>
                </div>
            `
        }
    ];

    let currentPage = 0;
    let totalPages = pages.length;
    let flipbookElement = null;
    let dotsContainer = null;

    // Initialize flipbook
    function init() {
        flipbookElement = document.getElementById('flipbook');
        dotsContainer = document.getElementById('flipbookDots');
        
        if (!flipbookElement || !dotsContainer) return;

        // Create pages
        createPages();
        
        // Create navigation dots
        createDots();
        
        // Setup event listeners
        setupEventListeners();
        
        // Update display
        updateDisplay();
    }

    // Create flipbook pages
    function createPages() {
        flipbookElement.innerHTML = '';
        
        pages.forEach((page, index) => {
            const pageElement = document.createElement('div');
            pageElement.className = 'page';
            pageElement.id = `page-${index}`;
            pageElement.innerHTML = `
                <div class="page-content">
                    ${page.content}
                </div>
                <div class="page-number">${index + 1}</div>
            `;
            
            if (index !== currentPage) {
                pageElement.style.display = 'none';
            }
            
            flipbookElement.appendChild(pageElement);
        });
    }

    // Create navigation dots
    function createDots() {
        dotsContainer.innerHTML = '';
        
        pages.forEach((_, index) => {
            const dot = document.createElement('span');
            dot.className = 'nav-dot' + (index === currentPage ? ' active' : '');
            dot.addEventListener('click', () => goToPage(index));
            dotsContainer.appendChild(dot);
        });
    }

    // Setup event listeners
    function setupEventListeners() {
        const prevBtn = document.getElementById('prevPage');
        const nextBtn = document.getElementById('nextPage');
        
        if (prevBtn) {
            prevBtn.addEventListener('click', prevPage);
        }
        
        if (nextBtn) {
            nextBtn.addEventListener('click', nextPage);
        }

        // Touch/swipe support for mobile
        let touchStartX = 0;
        let touchEndX = 0;

        flipbookElement.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });

        flipbookElement.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            handleSwipe();
        }, { passive: true });

        // Mouse drag support for laptop/desktop
        let mouseStartX = 0;
        let mouseEndX = 0;
        let isDragging = false;

        flipbookElement.addEventListener('mousedown', (e) => {
            isDragging = true;
            mouseStartX = e.clientX;
            flipbookElement.style.cursor = 'grabbing';
        });

        flipbookElement.addEventListener('mousemove', (e) => {
            if (!isDragging) return;
            e.preventDefault();
        });

        flipbookElement.addEventListener('mouseup', (e) => {
            if (!isDragging) return;
            isDragging = false;
            mouseEndX = e.clientX;
            flipbookElement.style.cursor = 'grab';
            handleMouseSwipe();
        });

        flipbookElement.addEventListener('mouseleave', (e) => {
            if (isDragging) {
                isDragging = false;
                mouseEndX = e.clientX;
                flipbookElement.style.cursor = 'grab';
                handleMouseSwipe();
            }
        });

        // Set initial cursor style
        flipbookElement.style.cursor = 'grab';

        function handleSwipe() {
            const swipeThreshold = 50;
            const diff = touchStartX - touchEndX;
            
            if (diff > swipeThreshold) {
                nextPage();
            } else if (diff < -swipeThreshold) {
                prevPage();
            }
        }

        function handleMouseSwipe() {
            const swipeThreshold = 50;
            const diff = mouseStartX - mouseEndX;
            
            if (diff > swipeThreshold) {
                nextPage();
            } else if (diff < -swipeThreshold) {
                prevPage();
            }
        }

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            const flipbookSection = document.getElementById('flipbook-section');
            if (flipbookSection && flipbookSection.classList.contains('active')) {
                if (e.key === 'ArrowRight') {
                    nextPage();
                } else if (e.key === 'ArrowLeft') {
                    prevPage();
                }
            }
        });
    }

    // Go to specific page
    function goToPage(pageIndex) {
        if (pageIndex < 0 || pageIndex >= totalPages) return;
        
        const currentPageEl = document.getElementById(`page-${currentPage}`);
        const targetPageEl = document.getElementById(`page-${pageIndex}`);
        
        if (currentPageEl && targetPageEl) {
            // Animation
            currentPageEl.style.animation = 'fadeOut 0.3s ease';
            
            setTimeout(() => {
                currentPageEl.style.display = 'none';
                currentPageEl.style.animation = '';
                
                currentPage = pageIndex;
                targetPageEl.style.display = 'block';
                targetPageEl.style.animation = 'fadeIn 0.3s ease';
                
                updateDisplay();
            }, 300);
        }
    }

    // Previous page
    function prevPage() {
        if (currentPage > 0) {
            goToPage(currentPage - 1);
        }
    }

    // Next page
    function nextPage() {
        if (currentPage < totalPages - 1) {
            goToPage(currentPage + 1);
        }
    }

    // Update display
    function updateDisplay() {
        // Update page counter
        const currentPageSpan = document.getElementById('currentPage');
        const totalPagesSpan = document.getElementById('totalPages');
        
        if (currentPageSpan) currentPageSpan.textContent = currentPage + 1;
        if (totalPagesSpan) totalPagesSpan.textContent = totalPages;
        
        // Update navigation buttons
        const prevBtn = document.getElementById('prevPage');
        const nextBtn = document.getElementById('nextPage');
        
        if (prevBtn) prevBtn.disabled = currentPage === 0;
        if (nextBtn) nextBtn.disabled = currentPage === totalPages - 1;
        
        // Update dots
        const dots = dotsContainer.querySelectorAll('.nav-dot');
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentPage);
        });
    }

    // Public API
    return {
        init: init,
        goToPage: goToPage,
        nextPage: nextPage,
        prevPage: prevPage,
        getCurrentPage: () => currentPage,
        getTotalPages: () => totalPages
    };
})();

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    FlipbookModule.init();
});
