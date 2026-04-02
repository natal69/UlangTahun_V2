document.addEventListener('DOMContentLoaded', () => {
    const btnBuka = document.getElementById('btn-buka');
    const introScreen = document.getElementById('intro-screen');
    const mainScreen = document.getElementById('main-screen');
    const bgMusic = document.getElementById('bg-music');
    const btnAudio = document.getElementById('btn-audio');

    // --- Fungsi Bikin Hujan Balon, Rumbai & Lope-lope Mengalir Terus ---
    function createDecorations() {
        const container = document.getElementById('decorations');
        container.innerHTML = ''; 
        
        const confettiColors = ['#FFD700', '#FF69B4', '#00FFFF', '#32CD32', '#FF4500', '#9370DB', '#FFFFFF'];
        const heartEmojis = ['❤️', '✨', '💕', '🌟', '😊', '🎉']; // Lope-lope dicampur bintang biar natural
        
        // 1. Balon (30 Buah) 
        for(let i = 0; i < 30; i++) {
            let balloon = document.createElement('div');
            balloon.className = 'balloon';
            balloon.style.left = Math.random() * 100 + 'vw';
            
            let duration = Math.random() * 7 + 5; // 5-12 detik
            balloon.style.animationDuration = duration + 's'; 
            balloon.style.animationDelay = (Math.random() * 10) + 's'; 
            
            let scale = Math.random() * 0.8 + 0.5; 
            balloon.style.transform = `scale(${scale})`;
            container.appendChild(balloon);
        }
        
        // 2. Rumbai / Confetti (100 Buah)
        for(let i = 0; i < 100; i++) {
            let streamer = document.createElement('div');
            streamer.className = 'streamer';
            streamer.style.left = Math.random() * 100 + 'vw';
            streamer.style.backgroundColor = confettiColors[Math.floor(Math.random() * confettiColors.length)];
            
            let duration = Math.random() * 4 + 3; // 3-7 detik
            streamer.style.animationDuration = duration + 's'; 
            streamer.style.animationDelay = (Math.random() * 10) + 's';
            
            streamer.style.width = (Math.random() * 6 + 4) + 'px';
            streamer.style.height = (Math.random() * 20 + 10) + 'px';
            
            container.appendChild(streamer);
        }

        // 3. Lope-lope & Bintang (50 Buah) 
        for(let i = 0; i < 50; i++) {
            let heart = document.createElement('div');
            heart.className = 'heart';
            heart.innerText = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
            
            heart.style.left = Math.random() * 100 + 'vw';
            
            let duration = Math.random() * 6 + 4; // 4-10 detik
            heart.style.animationDuration = duration + 's'; 
            heart.style.animationDelay = (Math.random() * 10) + 's';
            
            let scale = Math.random() * 1 + 0.8; 
            heart.style.transform = `scale(${scale})`;
            heart.style.opacity = Math.random() * 0.5 + 0.5; 

            container.appendChild(heart);
        }
    }

    // --- 1. Logika Klik Tombol Kejutan ---
    btnBuka.addEventListener('click', () => {
        introScreen.classList.remove('active');
        introScreen.classList.add('hidden');
        
        setTimeout(() => {
            mainScreen.classList.remove('hidden');
            mainScreen.classList.add('active');
            createDecorations();
        }, 500);

        bgMusic.play();
        btnAudio.textContent = '🔊';
    });

    // --- 2. Tombol Pause/Play Lagu ---
    btnAudio.addEventListener('click', () => {
        if (bgMusic.paused) {
            bgMusic.play();
            btnAudio.textContent = '🔊';
        } else {
            bgMusic.pause();
            btnAudio.textContent = '🔇';
        }
    });

    // --- 3. Slider Teks (VERSI PDKT AMAN) ---
    const quotes = [
        "Semangat terus ya belajarnya! Semesta pasti dukung calon dokter yang satu ini 🩺✨",
        "Tetap jadi Debby yang ceria, karena senyummu sering bikin hari orang lain ikut cerah 😊",
        "Semoga di umur yang baru ini, makin banyak hal baik yang datang tanpa permisi 🎉🚀"
    ];
    
    let currentQuoteIndex = 0;
    const quoteElement = document.getElementById('quote-text');
    const dots = document.querySelectorAll('.dot');

    // Menggunakan trik pre-load agar pas web dibuka pertama kali, teksnya langsung benar
    quoteElement.textContent = quotes[0];

    setInterval(() => {
        quoteElement.style.opacity = 0;
        
        setTimeout(() => {
            currentQuoteIndex = (currentQuoteIndex + 1) % quotes.length;
            quoteElement.textContent = quotes[currentQuoteIndex];
            
            dots.forEach(dot => dot.classList.remove('active'));
            dots[currentQuoteIndex].classList.add('active');
            
            quoteElement.style.opacity = 1;
        }, 500); 
        
    }, 4500); // Waktu diatur agak lebih lama (4,5 detik) biar bacanya lebih santai
});