// ==========================================
// REFLECTION MODULE - Heart's Message with Animation
// ==========================================

const ReflectionModule = (function() {
    let isPlaying = false;
    let speechIndex = 0;
    let speechTimeout = null;
    let audioContext = null;

    // Heart's messages (like a story/song)
    const heartMessages = [
        {
            text: "Assalamu'alaikum teman-teman! Aku adalah jantungmu. Senang sekali bisa berbicara denganmu hari ini! 💕",
            duration: 5000
        },
        {
            text: "Tahukah kamu? Aku bekerja keras setiap detik, memompa darah ke seluruh tubuhmu tanpa pernah berhenti...",
            duration: 5000
        },
        {
            text: "🎵 Aku berdetak... tuk tuk tuk... mengalirkan darah yang penuh cinta... 🎵",
            duration: 4000
        },
        {
            text: "Aku ingin bercerita... Setiap hari aku memompa sekitar 7.500 liter darah lho! Capek? Tentu saja, tapi aku melakukannya dengan senang hati untukmu!",
            duration: 6000
        },
        {
            text: "Tapi tahukah kamu, aku juga butuh dijaga agar tetap sehat dan kuat... 🥺",
            duration: 4000
        },
        {
            text: "🍎 Pertama, berilah aku makanan yang bergizi! Sayuran hijau, buah-buahan, ikan, dan kacang-kacangan sangat aku sukai!",
            duration: 5000
        },
        {
            text: "Hindarilah makanan berlemak berlebihan dan makanan cepat saji ya... Mereka bisa menyumbat pembuluh darahku 😢",
            duration: 5000
        },
        {
            text: "🏃 Kedua, ajaklah aku berolahraga! Shalat 5 waktu itu bagus lho, gerakannya melatih otot dan melancarkan peredaran darah!",
            duration: 5000
        },
        {
            text: "Jalan kaki ke masjid, berenang, atau bermain bersama teman-teman... Aku sangat suka! Rasulullah juga menganjurkannya! 🕌",
            duration: 5000
        },
        {
            text: "🎵 Kalau tubuh sehat... hatipun senang... bisa beribadah... kepada Tuhan... 🎵",
            duration: 4000
        },
        {
            text: "😊 Ketiga, jagalah emosimu! Ketika marah, aku berdetak sangat kencang dan itu tidak baik untukku...",
            duration: 5000
        },
        {
            text: "Ingatlah, Rasulullah bersabda: 'Jika marah, duduklah. Jika masih marah, berbaringlah.' Lalu berwudhulah! ✨",
            duration: 5000
        },
        {
            text: "🤲 Berdoa dan berdzikirlah kepada Allah... 'Ketahuilah, dengan mengingat Allah hati menjadi tenang.' (QS. Ar-Ra'd: 28)",
            duration: 5000
        },
        {
            text: "Tidurlah yang cukup, minimal 7-8 jam setiap malam. Saat kamu tidur, aku bisa beristirahat sedikit sambil tetap bekerja...",
            duration: 5000
        },
        {
            text: "🎵 Jantung yang sehat... tubuh yang kuat... siap beribadah... meraih berkah... 🎵",
            duration: 4000
        },
        {
            text: "Terakhir, berbuat baiklah kepada sesama! Membantu orang lain membuat hatiku bahagia dan sehat! 🤝",
            duration: 5000
        },
        {
            text: "Ingatlah selalu untuk berdoa: 'Ya Allah, sehatkan badanku, sehatkan pendengaranku, sehatkan penglihatanku...' 🤲",
            duration: 5000
        },
        {
            text: "Terima kasih sudah mendengarkan ceritaku! Aku berjanji akan terus bekerja keras untukmu. Jagalah aku ya! 💕",
            duration: 5000
        },
        {
            text: "🎵 Sehat jasmani... sehat rohani... hidup bahagia... dalam lindungan Ilahi... 🎵 Wassalamu'alaikum! 💖",
            duration: 5000
        }
    ];

    // Initialize reflection module
    function init() {
        setupPlayButton();
        setupTabs();
        setupHeartAnimation();
    }

    // Setup play button
    function setupPlayButton() {
        const playBtn = document.getElementById('playReflection');
        if (playBtn) {
            playBtn.addEventListener('click', togglePlayback);
        }
    }

    // Toggle playback
    function togglePlayback() {
        if (isPlaying) {
            stopPlayback();
        } else {
            startPlayback();
        }
    }

    // Start playback
    function startPlayback() {
        isPlaying = true;
        speechIndex = 0;
        
        const playBtn = document.getElementById('playReflection');
        if (playBtn) {
            playBtn.innerHTML = '<i class="fas fa-pause"></i> Jeda';
            playBtn.classList.add('playing');
        }

        const heartMouth = document.getElementById('heartMouth');
        if (heartMouth) {
            heartMouth.classList.add('talking');
        }

        // Initialize audio context for sound effects
        initAudioContext();

        playNextMessage();
    }

    // Stop playback
    function stopPlayback() {
        isPlaying = false;
        
        if (speechTimeout) {
            clearTimeout(speechTimeout);
            speechTimeout = null;
        }

        const playBtn = document.getElementById('playReflection');
        if (playBtn) {
            playBtn.innerHTML = '<i class="fas fa-play"></i> Putar Pesan Jantung';
            playBtn.classList.remove('playing');
        }

        const heartMouth = document.getElementById('heartMouth');
        if (heartMouth) {
            heartMouth.classList.remove('talking');
        }

        // Reset progress
        const progressBar = document.getElementById('audioProgress');
        if (progressBar) {
            progressBar.style.width = '0%';
        }
    }

    // Play next message
    function playNextMessage() {
        if (!isPlaying || speechIndex >= heartMessages.length) {
            stopPlayback();
            return;
        }

        const message = heartMessages[speechIndex];
        const speechBubble = document.getElementById('heartSpeech');
        const progressBar = document.getElementById('audioProgress');

        if (speechBubble) {
            // Animate text change
            speechBubble.style.opacity = '0';
            
            setTimeout(() => {
                speechBubble.textContent = message.text;
                speechBubble.style.opacity = '1';
            }, 300);
        }

        // Update progress
        if (progressBar) {
            const totalDuration = heartMessages.reduce((sum, m) => sum + m.duration, 0);
            const currentProgress = heartMessages.slice(0, speechIndex + 1).reduce((sum, m) => sum + m.duration, 0);
            progressBar.style.width = `${(currentProgress / totalDuration) * 100}%`;
        }

        // Play heartbeat sound for singing parts
        if (message.text.includes('🎵')) {
            playHeartbeatSound();
        }

        // Schedule next message
        speechTimeout = setTimeout(() => {
            speechIndex++;
            playNextMessage();
        }, message.duration);
    }

    // Initialize Web Audio API
    function initAudioContext() {
        if (!audioContext) {
            try {
                audioContext = new (window.AudioContext || window.webkitAudioContext)();
            } catch (e) {
                console.log('Web Audio API not supported');
            }
        }
    }

    // Play heartbeat sound
    function playHeartbeatSound() {
        if (!audioContext) return;

        try {
            // Create oscillator for heartbeat sound
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();

            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);

            oscillator.frequency.value = 80;
            oscillator.type = 'sine';

            gainNode.gain.setValueAtTime(0, audioContext.currentTime);
            gainNode.gain.linearRampToValueAtTime(0.3, audioContext.currentTime + 0.05);
            gainNode.gain.linearRampToValueAtTime(0, audioContext.currentTime + 0.2);

            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.3);

            // Second beat
            setTimeout(() => {
                if (!audioContext) return;
                
                const osc2 = audioContext.createOscillator();
                const gain2 = audioContext.createGain();

                osc2.connect(gain2);
                gain2.connect(audioContext.destination);

                osc2.frequency.value = 60;
                osc2.type = 'sine';

                gain2.gain.setValueAtTime(0, audioContext.currentTime);
                gain2.gain.linearRampToValueAtTime(0.2, audioContext.currentTime + 0.05);
                gain2.gain.linearRampToValueAtTime(0, audioContext.currentTime + 0.15);

                osc2.start(audioContext.currentTime);
                osc2.stop(audioContext.currentTime + 0.2);
            }, 200);
        } catch (e) {
            console.log('Audio playback error');
        }
    }

    // Setup tabs
    function setupTabs() {
        const tabBtns = document.querySelectorAll('.tab-btn');
        
        tabBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const tabName = btn.dataset.tab;
                
                // Update active button
                tabBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                
                // Update active content
                document.querySelectorAll('.tab-content').forEach(content => {
                    content.classList.remove('active');
                });
                
                const targetContent = document.getElementById(`tab-${tabName}`);
                if (targetContent) {
                    targetContent.classList.add('active');
                }
            });
        });
    }

    // Setup heart animation
    function setupHeartAnimation() {
        const heartCharacter = document.querySelector('.heart-character');
        
        if (heartCharacter) {
            // Add bounce on hover
            heartCharacter.addEventListener('mouseenter', () => {
                heartCharacter.style.animation = 'bounce 0.5s ease';
            });

            heartCharacter.addEventListener('animationend', () => {
                heartCharacter.style.animation = '';
            });

            // Click to wink
            heartCharacter.addEventListener('click', () => {
                const leftEye = heartCharacter.querySelector('.eye.left');
                if (leftEye) {
                    leftEye.style.transform = 'scaleY(0.1)';
                    setTimeout(() => {
                        leftEye.style.transform = '';
                    }, 300);
                }
            });
        }
    }

    // Add CSS for bounce animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes bounce {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-20px); }
        }
        
        #heartSpeech {
            transition: opacity 0.3s ease;
        }
        
        .heart-character {
            cursor: pointer;
            transition: transform 0.3s ease;
        }
        
        .heart-character:hover {
            transform: scale(1.05);
        }
    `;
    document.head.appendChild(style);

    // Public API
    return {
        init: init,
        play: startPlayback,
        stop: stopPlayback,
        toggle: togglePlayback
    };
})();

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    ReflectionModule.init();
});
