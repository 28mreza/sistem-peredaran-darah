// ==========================================
// GAME MODULE - Game-based Assessment
// ==========================================

const GameModule = (function() {
    let currentGame = null;
    let currentQuizIndex = 0;
    let quizScore = 0;
    let matchScore = 0;
    let matchTimer = null;
    let matchTime = 0;
    let selectedCards = [];
    let matchedPairs = 0;
    let dragDropLevel = 1;

    // Quiz questions
    const quizQuestions = [
        {
            question: "Apa fungsi utama jantung dalam sistem peredaran darah?",
            options: [
                "Menyaring darah",
                "Memompa darah ke seluruh tubuh",
                "Menghasilkan sel darah",
                "Menyimpan oksigen"
            ],
            correct: 1,
            explanation: "Jantung berfungsi sebagai pompa yang mengalirkan darah ke seluruh tubuh."
        },
        {
            question: "Ruang jantung yang memompa darah ke seluruh tubuh adalah...",
            options: [
                "Atrium kanan",
                "Atrium kiri",
                "Ventrikel kanan",
                "Ventrikel kiri"
            ],
            correct: 3,
            explanation: "Ventrikel kiri memompa darah bersih ke seluruh tubuh melalui aorta."
        },
        {
            question: "Pembuluh darah yang membawa darah dari jantung ke seluruh tubuh disebut...",
            options: [
                "Vena",
                "Arteri",
                "Kapiler",
                "Aorta"
            ],
            correct: 1,
            explanation: "Arteri adalah pembuluh darah yang membawa darah dari jantung ke seluruh tubuh."
        },
        {
            question: "Darah yang kaya oksigen mengalir melalui...",
            options: [
                "Vena kava",
                "Arteri pulmonalis",
                "Vena pulmonalis",
                "Semua pembuluh darah"
            ],
            correct: 2,
            explanation: "Vena pulmonalis membawa darah kaya oksigen dari paru-paru ke jantung."
        },
        {
            question: "Peredaran darah kecil adalah peredaran darah dari...",
            options: [
                "Jantung ke seluruh tubuh",
                "Jantung ke paru-paru",
                "Jantung ke otak",
                "Jantung ke kaki"
            ],
            correct: 1,
            explanation: "Peredaran darah kecil adalah aliran darah dari jantung ke paru-paru dan kembali."
        },
        {
            question: "Sel darah yang berfungsi membawa oksigen adalah...",
            options: [
                "Sel darah putih",
                "Keping darah",
                "Sel darah merah",
                "Plasma darah"
            ],
            correct: 2,
            explanation: "Sel darah merah mengandung hemoglobin yang mengikat oksigen."
        },
        {
            question: "Berapa jumlah ruang yang dimiliki jantung manusia?",
            options: [
                "2 ruang",
                "3 ruang",
                "4 ruang",
                "5 ruang"
            ],
            correct: 2,
            explanation: "Jantung manusia memiliki 4 ruang: 2 atrium dan 2 ventrikel."
        },
        {
            question: "Pembuluh darah terkecil tempat pertukaran zat disebut...",
            options: [
                "Arteri",
                "Vena",
                "Aorta",
                "Kapiler"
            ],
            correct: 3,
            explanation: "Kapiler adalah pembuluh darah terkecil tempat pertukaran oksigen dan zat-zat lainnya."
        },
        {
            question: "Golongan darah yang disebut donor universal adalah...",
            options: [
                "Golongan A",
                "Golongan B",
                "Golongan AB",
                "Golongan O"
            ],
            correct: 3,
            explanation: "Golongan O disebut donor universal karena dapat didonorkan ke semua golongan."
        },
        {
            question: "Apa yang terjadi jika jantung berhenti memompa darah?",
            options: [
                "Tubuh akan baik-baik saja",
                "Sel-sel tubuh tidak mendapat oksigen dan nutrisi",
                "Darah akan tetap mengalir",
                "Tidak terjadi apa-apa"
            ],
            correct: 1,
            explanation: "Jika jantung berhenti, sel-sel tidak mendapat oksigen dan nutrisi yang dibutuhkan untuk hidup."
        }
    ];

    // Matching game data
    const matchingPairs = [
        { text: "Atrium Kanan", pair: "Menerima darah kotor" },
        { text: "Ventrikel Kiri", pair: "Memompa ke seluruh tubuh" },
        { text: "Aorta", pair: "Arteri terbesar" },
        { text: "Sel Darah Merah", pair: "Membawa oksigen" },
        { text: "Vena", pair: "Menuju jantung" },
        { text: "Kapiler", pair: "Pertukaran zat" },
        { text: "Plasma", pair: "Cairan darah" },
        { text: "Trombosit", pair: "Pembekuan darah" }
    ];

    // Drag & drop data
    const dragDropData = {
        level1: {
            instruction: "Susun urutan peredaran darah besar!",
            items: [
                "Ventrikel Kiri",
                "Aorta",
                "Arteri",
                "Kapiler Tubuh",
                "Vena",
                "Vena Kava",
                "Atrium Kanan"
            ],
            correctOrder: [0, 1, 2, 3, 4, 5, 6]
        },
        level2: {
            instruction: "Susun urutan peredaran darah kecil!",
            items: [
                "Ventrikel Kanan",
                "Arteri Pulmonalis",
                "Paru-paru",
                "Vena Pulmonalis",
                "Atrium Kiri"
            ],
            correctOrder: [0, 1, 2, 3, 4]
        }
    };

    // Start a game
    function startGame(gameType) {
        currentGame = gameType;
        
        // Hide menu
        document.getElementById('gameMenu').style.display = 'none';
        document.getElementById('gameResult').style.display = 'none';

        switch(gameType) {
            case 'quiz':
                initQuizGame();
                break;
            case 'matching':
                initMatchingGame();
                break;
            case 'dragdrop':
                initDragDropGame();
                break;
        }
    }

    // Back to menu
    function backToMenu() {
        // Hide all games
        document.getElementById('quizGame').style.display = 'none';
        document.getElementById('matchingGame').style.display = 'none';
        document.getElementById('dragdropGame').style.display = 'none';
        document.getElementById('gameResult').style.display = 'none';
        
        // Show menu
        document.getElementById('gameMenu').style.display = 'block';
        
        // Clear timer
        if (matchTimer) {
            clearInterval(matchTimer);
            matchTimer = null;
        }
        
        currentGame = null;
    }

    // ==========================================
    // QUIZ GAME
    // ==========================================
    function initQuizGame() {
        currentQuizIndex = 0;
        quizScore = 0;
        
        document.getElementById('quizGame').style.display = 'block';
        document.getElementById('quizScore').textContent = quizScore;
        
        showQuizQuestion();
    }

    function showQuizQuestion() {
        if (currentQuizIndex >= quizQuestions.length) {
            endQuizGame();
            return;
        }

        const question = quizQuestions[currentQuizIndex];
        const questionEl = document.getElementById('quizQuestion');
        const optionsEl = document.getElementById('quizOptions');
        const feedbackEl = document.getElementById('quizFeedback');
        const progressEl = document.getElementById('quizProgress');

        progressEl.textContent = currentQuizIndex + 1;
        feedbackEl.style.display = 'none';
        feedbackEl.className = 'quiz-feedback';

        questionEl.innerHTML = `
            <span class="question-number">Soal ${currentQuizIndex + 1}</span>
            <p>${question.question}</p>
        `;

        optionsEl.innerHTML = question.options.map((option, index) => `
            <button class="quiz-option" data-index="${index}">
                <span class="option-letter">${String.fromCharCode(65 + index)}</span>
                ${option}
            </button>
        `).join('');

        // Add event listeners
        optionsEl.querySelectorAll('.quiz-option').forEach(btn => {
            btn.addEventListener('click', () => selectQuizAnswer(btn, question));
        });
    }

    function selectQuizAnswer(button, question) {
        const selectedIndex = parseInt(button.dataset.index);
        const isCorrect = selectedIndex === question.correct;
        const optionsEl = document.getElementById('quizOptions');
        const feedbackEl = document.getElementById('quizFeedback');

        // Disable all options
        optionsEl.querySelectorAll('.quiz-option').forEach(btn => {
            btn.classList.add('disabled');
            if (parseInt(btn.dataset.index) === question.correct) {
                btn.classList.add('correct');
            }
        });

        if (isCorrect) {
            button.classList.add('correct');
            quizScore += 10;
            document.getElementById('quizScore').textContent = quizScore;
            feedbackEl.innerHTML = `<i class="fas fa-check-circle"></i> Benar! ${question.explanation}`;
            feedbackEl.className = 'quiz-feedback show correct';
        } else {
            button.classList.add('wrong');
            feedbackEl.innerHTML = `<i class="fas fa-times-circle"></i> Kurang tepat. ${question.explanation}`;
            feedbackEl.className = 'quiz-feedback show wrong';
        }

        // Next question after delay
        setTimeout(() => {
            currentQuizIndex++;
            showQuizQuestion();
        }, 2500);
    }

    function endQuizGame() {
        document.getElementById('quizGame').style.display = 'none';
        showGameResult(quizScore, 100, 'quiz');
    }

    // ==========================================
    // MATCHING GAME
    // ==========================================
    function initMatchingGame() {
        matchScore = 0;
        matchedPairs = 0;
        selectedCards = [];
        matchTime = 0;

        document.getElementById('matchingGame').style.display = 'block';
        document.getElementById('matchScore').textContent = '0';
        
        createMatchingCards();
        startMatchTimer();
    }

    function createMatchingCards() {
        const container = document.getElementById('matchingContainer');
        container.innerHTML = '';

        // Create cards array with pairs
        let cards = [];
        matchingPairs.forEach((pair, index) => {
            cards.push({ type: 'text', value: pair.text, pairId: index });
            cards.push({ type: 'pair', value: pair.pair, pairId: index });
        });

        // Shuffle cards
        cards = shuffleArray(cards);

        // Create card elements
        cards.forEach((card, index) => {
            const cardEl = document.createElement('div');
            cardEl.className = 'match-card';
            cardEl.dataset.pairId = card.pairId;
            cardEl.dataset.type = card.type;
            cardEl.dataset.index = index;
            cardEl.innerHTML = `<span class="card-content" style="display: none;">${card.value}</span><i class="fas fa-question"></i>`;
            
            cardEl.addEventListener('click', () => flipMatchCard(cardEl));
            container.appendChild(cardEl);
        });
    }

    function flipMatchCard(card) {
        if (card.classList.contains('flipped') || card.classList.contains('matched') || selectedCards.length >= 2) {
            return;
        }

        card.classList.add('flipped');
        card.innerHTML = card.querySelector('.card-content').textContent;
        selectedCards.push(card);

        if (selectedCards.length === 2) {
            checkMatch();
        }
    }

    function checkMatch() {
        const [card1, card2] = selectedCards;
        const match = card1.dataset.pairId === card2.dataset.pairId && card1.dataset.type !== card2.dataset.type;

        setTimeout(() => {
            if (match) {
                card1.classList.add('matched');
                card2.classList.add('matched');
                matchedPairs++;
                document.getElementById('matchScore').textContent = matchedPairs;

                if (matchedPairs === matchingPairs.length) {
                    endMatchingGame();
                }
            } else {
                card1.classList.remove('flipped');
                card2.classList.remove('flipped');
                card1.innerHTML = `<span class="card-content" style="display: none;">${card1.textContent}</span><i class="fas fa-question"></i>`;
                card2.innerHTML = `<span class="card-content" style="display: none;">${card2.textContent}</span><i class="fas fa-question"></i>`;
            }
            selectedCards = [];
        }, 1000);
    }

    function startMatchTimer() {
        matchTime = 0;
        updateMatchTimerDisplay();
        
        matchTimer = setInterval(() => {
            matchTime++;
            updateMatchTimerDisplay();
        }, 1000);
    }

    function updateMatchTimerDisplay() {
        const minutes = Math.floor(matchTime / 60).toString().padStart(2, '0');
        const seconds = (matchTime % 60).toString().padStart(2, '0');
        document.getElementById('matchTimer').textContent = `${minutes}:${seconds}`;
    }

    function endMatchingGame() {
        clearInterval(matchTimer);
        document.getElementById('matchingGame').style.display = 'none';
        
        // Calculate score based on time (max 100, lose 1 point per 3 seconds)
        const timeBonus = Math.max(0, 100 - Math.floor(matchTime / 3));
        const finalScore = Math.min(100, Math.floor((matchedPairs / matchingPairs.length) * 50 + timeBonus / 2));
        
        showGameResult(finalScore, 100, 'matching');
    }

    // ==========================================
    // DRAG & DROP GAME
    // ==========================================
    function initDragDropGame() {
        dragDropLevel = 1;
        
        document.getElementById('dragdropGame').style.display = 'block';
        
        setupDragDropLevel();
    }

    function setupDragDropLevel() {
        const levelData = dragDropLevel === 1 ? dragDropData.level1 : dragDropData.level2;
        
        document.getElementById('ddLevel').textContent = dragDropLevel;
        document.getElementById('ddInstruction').textContent = levelData.instruction;
        
        const dropZone = document.getElementById('dropZone');
        const dragItems = document.getElementById('dragItems');
        
        // Create drop slots
        dropZone.innerHTML = levelData.items.map((_, index) => `
            <div class="drop-slot" data-index="${index}">
                <span class="slot-number">${index + 1}</span>
            </div>
        `).join('');
        
        // Create draggable items (shuffled)
        const shuffledItems = shuffleArray([...levelData.items].map((item, index) => ({ item, originalIndex: index })));
        
        dragItems.innerHTML = shuffledItems.map(({ item, originalIndex }) => `
            <div class="drag-item" draggable="true" data-original="${originalIndex}">
                ${item}
            </div>
        `).join('');
        
        // Setup drag events
        setupDragEvents();
    }

    function setupDragEvents() {
        const dragItems = document.querySelectorAll('.drag-item');
        const dropSlots = document.querySelectorAll('.drop-slot');
        
        let draggedItem = null;

        dragItems.forEach(item => {
            // Mouse drag
            item.addEventListener('dragstart', (e) => {
                draggedItem = item;
                item.classList.add('dragging');
                e.dataTransfer.effectAllowed = 'move';
            });

            item.addEventListener('dragend', () => {
                item.classList.remove('dragging');
                draggedItem = null;
            });

            // Touch drag
            let touchStartX, touchStartY;
            
            item.addEventListener('touchstart', (e) => {
                draggedItem = item;
                item.classList.add('dragging');
                touchStartX = e.touches[0].clientX;
                touchStartY = e.touches[0].clientY;
            }, { passive: true });

            item.addEventListener('touchmove', (e) => {
                if (!draggedItem) return;
                
                const touch = e.touches[0];
                const moveX = touch.clientX - touchStartX;
                const moveY = touch.clientY - touchStartY;
                
                item.style.transform = `translate(${moveX}px, ${moveY}px)`;
                
                // Highlight drop zones
                dropSlots.forEach(slot => {
                    const rect = slot.getBoundingClientRect();
                    if (touch.clientX >= rect.left && touch.clientX <= rect.right &&
                        touch.clientY >= rect.top && touch.clientY <= rect.bottom) {
                        slot.classList.add('highlight');
                    } else {
                        slot.classList.remove('highlight');
                    }
                });
            }, { passive: true });

            item.addEventListener('touchend', (e) => {
                if (!draggedItem) return;
                
                const touch = e.changedTouches[0];
                
                dropSlots.forEach(slot => {
                    const rect = slot.getBoundingClientRect();
                    if (touch.clientX >= rect.left && touch.clientX <= rect.right &&
                        touch.clientY >= rect.top && touch.clientY <= rect.bottom) {
                        handleDrop(slot, draggedItem);
                    }
                    slot.classList.remove('highlight');
                });
                
                item.style.transform = '';
                item.classList.remove('dragging');
                draggedItem = null;
            });
        });

        dropSlots.forEach(slot => {
            slot.addEventListener('dragover', (e) => {
                e.preventDefault();
                slot.classList.add('highlight');
            });

            slot.addEventListener('dragleave', () => {
                slot.classList.remove('highlight');
            });

            slot.addEventListener('drop', (e) => {
                e.preventDefault();
                slot.classList.remove('highlight');
                
                if (draggedItem) {
                    handleDrop(slot, draggedItem);
                }
            });
        });
    }

    function handleDrop(slot, item) {
        // If slot already has an item, swap
        const existingItem = slot.querySelector('.drag-item');
        if (existingItem) {
            document.getElementById('dragItems').appendChild(existingItem);
        }
        
        slot.appendChild(item);
        slot.classList.add('has-item');
        item.style.transform = '';
    }

    function checkDragDropAnswer() {
        const levelData = dragDropLevel === 1 ? dragDropData.level1 : dragDropData.level2;
        const dropSlots = document.querySelectorAll('.drop-slot');
        
        let correct = true;
        let correctCount = 0;
        
        dropSlots.forEach((slot, index) => {
            const item = slot.querySelector('.drag-item');
            if (!item || parseInt(item.dataset.original) !== levelData.correctOrder[index]) {
                correct = false;
            } else {
                correctCount++;
            }
        });

        if (correct) {
            if (dragDropLevel === 1) {
                alert('🎉 Benar! Lanjut ke level 2...');
                dragDropLevel = 2;
                setupDragDropLevel();
            } else {
                document.getElementById('dragdropGame').style.display = 'none';
                showGameResult(100, 100, 'dragdrop');
            }
        } else {
            const percentage = Math.round((correctCount / levelData.items.length) * 100);
            alert(`❌ Masih ada yang salah. ${correctCount}/${levelData.items.length} benar (${percentage}%). Coba lagi!`);
        }
    }

    // ==========================================
    // GAME RESULT
    // ==========================================
    function showGameResult(score, maxScore, gameType) {
        const resultEl = document.getElementById('gameResult');
        const iconEl = document.getElementById('resultIcon');
        const titleEl = document.getElementById('resultTitle');
        const messageEl = document.getElementById('resultMessage');
        const scoreValueEl = resultEl.querySelector('.score-value');
        const starsEl = document.getElementById('resultStars');
        
        resultEl.style.display = 'flex';
        
        const percentage = (score / maxScore) * 100;
        scoreValueEl.textContent = score;
        
        // Set stars
        const starCount = percentage >= 80 ? 3 : percentage >= 60 ? 2 : percentage >= 40 ? 1 : 0;
        starsEl.innerHTML = Array(3).fill(0).map((_, i) => 
            `<i class="fas fa-star ${i < starCount ? 'active' : ''}"></i>`
        ).join('');
        
        // Set title and message
        if (percentage >= 80) {
            iconEl.innerHTML = '<i class="fas fa-trophy"></i>';
            iconEl.style.background = 'linear-gradient(135deg, #f1c40f, #e67e22)';
            titleEl.textContent = 'Luar Biasa! 🎉';
            messageEl.textContent = 'Kamu menguasai materi dengan sangat baik!';
        } else if (percentage >= 60) {
            iconEl.innerHTML = '<i class="fas fa-medal"></i>';
            iconEl.style.background = 'linear-gradient(135deg, #3498db, #2980b9)';
            titleEl.textContent = 'Bagus! 👍';
            messageEl.textContent = 'Kamu sudah memahami sebagian besar materi.';
        } else if (percentage >= 40) {
            iconEl.innerHTML = '<i class="fas fa-star-half-alt"></i>';
            iconEl.style.background = 'linear-gradient(135deg, #27ae60, #2ecc71)';
            titleEl.textContent = 'Cukup Baik';
            messageEl.textContent = 'Terus belajar untuk hasil yang lebih baik!';
        } else {
            iconEl.innerHTML = '<i class="fas fa-book-reader"></i>';
            iconEl.style.background = 'linear-gradient(135deg, #e74c3c, #c0392b)';
            titleEl.textContent = 'Perlu Belajar Lagi';
            messageEl.textContent = 'Baca kembali materi dan coba lagi ya!';
        }
    }

    // Restart current game
    function restartGame() {
        document.getElementById('gameResult').style.display = 'none';
        
        if (currentGame) {
            startGame(currentGame);
        }
    }

    // Utility: Shuffle array
    function shuffleArray(array) {
        const shuffled = [...array];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return shuffled;
    }

    // Public API
    return {
        startGame: startGame,
        backToMenu: backToMenu,
        checkDragDropAnswer: checkDragDropAnswer,
        restartGame: restartGame
    };
})();

// Expose to global scope for onclick handlers
window.startGame = GameModule.startGame;
window.backToMenu = GameModule.backToMenu;
window.checkDragDropAnswer = GameModule.checkDragDropAnswer;
window.restartGame = GameModule.restartGame;
