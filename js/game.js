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
    let playerName = '';
    let pendingGameType = null;
    
    // True/False game variables
    let tfIndex = 0;
    let tfScore = 0;
    
    // Fill blank game variables
    let fbIndex = 0;
    let fbScore = 0;

    // Leaderboard storage keys
    const LEADERBOARD_KEYS = {
        quiz: 'leaderboard_quiz',
        matching: 'leaderboard_matching',
        dragdrop: 'leaderboard_dragdrop',
        truefalse: 'leaderboard_truefalse',
        fillblank: 'leaderboard_fillblank'
    };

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

    // True/False questions
    const trueFalseQuestions = [
        {
            statement: "Jantung manusia memiliki 4 ruang.",
            isTrue: true,
            explanation: "Benar! Jantung memiliki 4 ruang: 2 atrium dan 2 ventrikel."
        },
        {
            statement: "Arteri membawa darah menuju jantung.",
            isTrue: false,
            explanation: "Salah! Arteri membawa darah DARI jantung ke seluruh tubuh. Vena yang membawa darah menuju jantung."
        },
        {
            statement: "Sel darah merah mengandung hemoglobin untuk mengikat oksigen.",
            isTrue: true,
            explanation: "Benar! Hemoglobin dalam sel darah merah berfungsi mengikat oksigen."
        },
        {
            statement: "Peredaran darah kecil adalah peredaran dari jantung ke seluruh tubuh.",
            isTrue: false,
            explanation: "Salah! Peredaran darah kecil adalah dari jantung ke paru-paru. Peredaran ke seluruh tubuh adalah peredaran darah besar."
        },
        {
            statement: "Ventrikel kiri memompa darah ke seluruh tubuh melalui aorta.",
            isTrue: true,
            explanation: "Benar! Ventrikel kiri memompa darah bersih ke seluruh tubuh melalui aorta."
        },
        {
            statement: "Golongan darah O disebut sebagai resipien universal.",
            isTrue: false,
            explanation: "Salah! Golongan darah O adalah DONOR universal. Golongan darah AB adalah resipien universal."
        },
        {
            statement: "Kapiler adalah pembuluh darah terkecil tempat pertukaran zat.",
            isTrue: true,
            explanation: "Benar! Kapiler adalah pembuluh darah terkecil tempat terjadi pertukaran oksigen, nutrisi, dan zat sisa."
        },
        {
            statement: "Trombosit berfungsi untuk melawan kuman penyakit.",
            isTrue: false,
            explanation: "Salah! Trombosit berfungsi untuk pembekuan darah. Yang melawan kuman adalah sel darah putih (leukosit)."
        },
        {
            statement: "Atrium kanan menerima darah kotor dari seluruh tubuh melalui vena kava.",
            isTrue: true,
            explanation: "Benar! Darah kotor dari seluruh tubuh masuk ke atrium kanan melalui vena kava superior dan inferior."
        },
        {
            statement: "Jantung terletak di rongga perut.",
            isTrue: false,
            explanation: "Salah! Jantung terletak di rongga dada (thorax), di antara kedua paru-paru."
        }
    ];

    // Fill in the blank questions
    const fillBlankQuestions = [
        {
            sentence: "Pembuluh darah yang membawa darah dari jantung ke seluruh tubuh adalah _____.",
            answer: "arteri",
            options: ["vena", "arteri", "kapiler", "aorta"]
        },
        {
            sentence: "Sel darah merah disebut juga _____.",
            answer: "eritrosit",
            options: ["leukosit", "trombosit", "eritrosit", "plasma"]
        },
        {
            sentence: "Ruang jantung bagian bawah disebut _____.",
            answer: "ventrikel",
            options: ["atrium", "ventrikel", "serambi", "aorta"]
        },
        {
            sentence: "Peredaran darah dari jantung ke paru-paru disebut peredaran darah _____.",
            answer: "kecil",
            options: ["besar", "kecil", "sistemik", "total"]
        },
        {
            sentence: "Cairan berwarna kuning dalam darah disebut _____.",
            answer: "plasma",
            options: ["plasma", "hemoglobin", "serum", "limfa"]
        },
        {
            sentence: "Pembuluh darah terbesar yang keluar dari jantung adalah _____.",
            answer: "aorta",
            options: ["vena kava", "aorta", "arteri pulmonalis", "kapiler"]
        },
        {
            sentence: "Sel darah putih berfungsi untuk _____ tubuh dari penyakit.",
            answer: "melindungi",
            options: ["merusak", "melindungi", "menyerang", "melemahkan"]
        },
        {
            sentence: "Katup jantung berfungsi mencegah darah mengalir _____.",
            answer: "kembali",
            options: ["cepat", "lambat", "kembali", "keluar"]
        }
    ];

    // ==========================================
    // NAME INPUT & LEADERBOARD FUNCTIONS
    // ==========================================
    
    // Show name input modal
    function showNameInput(gameType) {
        pendingGameType = gameType;
        const modal = document.getElementById('nameInputModal');
        const input = document.getElementById('playerNameInput');
        
        // Check if we have a saved name
        const savedName = localStorage.getItem('playerName');
        if (savedName) {
            input.value = savedName;
        } else {
            input.value = '';
        }
        
        modal.style.display = 'flex';
        input.focus();
        
        // Allow enter key to start
        input.onkeypress = function(e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                doConfirmNameAndStart();
            }
        };
    }

    // Hide name input modal
    function hideNameInput() {
        document.getElementById('nameInputModal').style.display = 'none';
        pendingGameType = null;
    }

    // Internal function to confirm name and start
    function doConfirmNameAndStart() {
        console.log('doConfirmNameAndStart called');
        const input = document.getElementById('playerNameInput');
        const name = input.value.trim();
        
        console.log('Name entered:', name);
        console.log('Pending game type:', pendingGameType);
        
        if (!name) {
            input.style.borderColor = '#e74c3c';
            input.placeholder = 'Nama tidak boleh kosong!';
            setTimeout(() => {
                input.style.borderColor = '';
                input.placeholder = 'Ketik namamu di sini...';
            }, 2000);
            return;
        }
        
        playerName = name;
        localStorage.setItem('playerName', name);
        
        document.getElementById('nameInputModal').style.display = 'none';
        
        if (pendingGameType) {
            const gameToStart = pendingGameType;
            pendingGameType = null;
            console.log('About to start game:', gameToStart);
            startGame(gameToStart);
        }
    }

    // Confirm name and start game (public wrapper)
    function confirmNameAndStart() {
        console.log('confirmNameAndStart called from button');
        doConfirmNameAndStart();
    }

    // Get leaderboard data
    function getLeaderboard(gameType) {
        const key = LEADERBOARD_KEYS[gameType];
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : [];
    }

    // Save score to leaderboard
    function saveToLeaderboard(gameType, score) {
        const key = LEADERBOARD_KEYS[gameType];
        let leaderboard = getLeaderboard(gameType);
        
        // Add new entry
        leaderboard.push({
            name: playerName,
            score: score,
            date: new Date().toISOString()
        });
        
        // Sort by score (descending)
        leaderboard.sort((a, b) => b.score - a.score);
        
        // Keep only top 10
        leaderboard = leaderboard.slice(0, 10);
        
        localStorage.setItem(key, JSON.stringify(leaderboard));
        
        return leaderboard;
    }

    // Show leaderboard modal
    function showLeaderboard(defaultTab = 'quiz') {
        const modal = document.getElementById('leaderboardModal');
        modal.style.display = 'flex';
        
        // Set active tab
        document.querySelectorAll('.lb-tab').forEach(tab => {
            tab.classList.toggle('active', tab.dataset.game === defaultTab);
        });
        
        renderLeaderboard(defaultTab);
    }

    // Hide leaderboard modal
    function hideLeaderboard() {
        document.getElementById('leaderboardModal').style.display = 'none';
    }

    // Switch leaderboard tab
    function switchLeaderboard(gameType) {
        document.querySelectorAll('.lb-tab').forEach(tab => {
            tab.classList.toggle('active', tab.dataset.game === gameType);
        });
        renderLeaderboard(gameType);
    }

    // Render leaderboard list
    function renderLeaderboard(gameType) {
        const list = document.getElementById('leaderboardList');
        const leaderboard = getLeaderboard(gameType);
        
        if (leaderboard.length === 0) {
            list.innerHTML = `
                <div class="lb-empty">
                    <i class="fas fa-trophy"></i>
                    <p>Belum ada skor tersimpan.<br>Jadilah yang pertama!</p>
                </div>
            `;
            return;
        }
        
        list.innerHTML = leaderboard.map((entry, index) => {
            const rankClass = index === 0 ? 'top-1' : index === 1 ? 'top-2' : index === 2 ? 'top-3' : '';
            return `
                <div class="lb-entry ${rankClass}">
                    <div class="lb-rank">${index + 1}</div>
                    <div class="lb-name">${escapeHtml(entry.name)}</div>
                    <div class="lb-score">${entry.score}</div>
                </div>
            `;
        }).join('');
    }

    // Render result leaderboard (top 5)
    function renderResultLeaderboard(gameType, currentScore) {
        const list = document.getElementById('resultLbList');
        const leaderboard = getLeaderboard(gameType).slice(0, 5);
        
        if (leaderboard.length === 0) {
            list.innerHTML = '<p style="text-align: center; color: #999; padding: 10px;">Belum ada data</p>';
            return;
        }
        
        list.innerHTML = leaderboard.map((entry, index) => {
            const isCurrent = entry.name === playerName && entry.score === currentScore;
            const rankClass = index === 0 ? 'top-1' : index === 1 ? 'top-2' : index === 2 ? 'top-3' : '';
            return `
                <div class="result-lb-entry ${rankClass} ${isCurrent ? 'current' : ''}">
                    <div class="lb-rank">${index + 1}</div>
                    <div class="lb-name">${escapeHtml(entry.name)} ${isCurrent ? '(Kamu)' : ''}</div>
                    <div class="lb-score">${entry.score}</div>
                </div>
            `;
        }).join('');
    }

    // Escape HTML to prevent XSS
    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    // Start a game
    function startGame(gameType) {
        console.log('Starting game:', gameType);
        currentGame = gameType;
        
        // Hide menu and name input modal
        document.getElementById('gameMenu').style.display = 'none';
        document.getElementById('gameResult').style.display = 'none';
        document.getElementById('nameInputModal').style.display = 'none';

        switch(gameType) {
            case 'quiz':
                console.log('Initializing quiz game');
                initQuizGame();
                break;
            case 'matching':
                console.log('Initializing matching game');
                initMatchingGame();
                break;
            case 'dragdrop':
                console.log('Initializing dragdrop game');
                initDragDropGame();
                break;
            case 'truefalse':
                console.log('Initializing true/false game');
                initTrueFalseGame();
                break;
            case 'fillblank':
                console.log('Initializing fill blank game');
                initFillBlankGame();
                break;
        }
    }

    // Back to menu
    function backToMenu() {
        // Hide all games
        document.getElementById('quizGame').style.display = 'none';
        document.getElementById('matchingGame').style.display = 'none';
        document.getElementById('dragdropGame').style.display = 'none';
        document.getElementById('truefalseGame').style.display = 'none';
        document.getElementById('fillblankGame').style.display = 'none';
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
                showGameAlert('success', 'Benar! 🎉', 'Urutan peredaran darah besar sudah tepat! Lanjut ke level 2...', 'Lanjut', () => {
                    dragDropLevel = 2;
                    setupDragDropLevel();
                });
            } else {
                showGameAlert('success', 'Selamat! 🏆', 'Kamu berhasil menyelesaikan kedua level dengan benar!', 'Lihat Hasil', () => {
                    document.getElementById('dragdropGame').style.display = 'none';
                    showGameResult(100, 100, 'dragdrop');
                });
            }
        } else {
            const percentage = Math.round((correctCount / levelData.items.length) * 100);
            showGameAlert('error', 'Belum Tepat', `${correctCount}/${levelData.items.length} urutan benar (${percentage}%). Periksa kembali urutannya!`, 'Coba Lagi', null);
        }
    }

    // ==========================================
    // TRUE/FALSE GAME
    // ==========================================
    function initTrueFalseGame() {
        tfIndex = 0;
        tfScore = 0;
        
        document.getElementById('truefalseGame').style.display = 'block';
        document.getElementById('tfScore').textContent = tfScore;
        document.getElementById('tfProgress').textContent = 1;
        document.getElementById('tfFeedback').innerHTML = '';
        
        showTrueFalseQuestion();
    }

    function showTrueFalseQuestion() {
        const question = trueFalseQuestions[tfIndex];
        const statementEl = document.getElementById('tfStatement');
        const feedbackEl = document.getElementById('tfFeedback');
        
        statementEl.innerHTML = `
            <div class="tf-number">Pernyataan ${tfIndex + 1} dari ${trueFalseQuestions.length}</div>
            <p class="tf-text">${question.statement}</p>
        `;
        
        feedbackEl.innerHTML = '';
        
        // Enable buttons
        document.querySelectorAll('.tf-btn').forEach(btn => {
            btn.disabled = false;
            btn.classList.remove('correct', 'wrong');
        });
    }

    function answerTrueFalse(answer) {
        const question = trueFalseQuestions[tfIndex];
        const feedbackEl = document.getElementById('tfFeedback');
        const buttons = document.querySelectorAll('.tf-btn');
        
        // Disable buttons
        buttons.forEach(btn => btn.disabled = true);
        
        const isCorrect = answer === question.isTrue;
        
        if (isCorrect) {
            tfScore += 10;
            document.getElementById('tfScore').textContent = tfScore;
            feedbackEl.innerHTML = `
                <div class="feedback correct">
                    <i class="fas fa-check-circle"></i>
                    <div>
                        <strong>Benar!</strong>
                        <p>${question.explanation}</p>
                    </div>
                </div>
            `;
        } else {
            feedbackEl.innerHTML = `
                <div class="feedback wrong">
                    <i class="fas fa-times-circle"></i>
                    <div>
                        <strong>Salah!</strong>
                        <p>${question.explanation}</p>
                    </div>
                </div>
            `;
        }
        
        // Highlight correct answer
        if (question.isTrue) {
            document.querySelector('.true-btn').classList.add('correct');
            if (!isCorrect) document.querySelector('.false-btn').classList.add('wrong');
        } else {
            document.querySelector('.false-btn').classList.add('correct');
            if (!isCorrect) document.querySelector('.true-btn').classList.add('wrong');
        }
        
        // Next question or finish
        setTimeout(() => {
            tfIndex++;
            if (tfIndex < trueFalseQuestions.length) {
                document.getElementById('tfProgress').textContent = tfIndex + 1;
                showTrueFalseQuestion();
            } else {
                document.getElementById('truefalseGame').style.display = 'none';
                showGameResult(tfScore, 100, 'truefalse');
            }
        }, 2500);
    }

    // ==========================================
    // FILL IN THE BLANK GAME
    // ==========================================
    function initFillBlankGame() {
        fbIndex = 0;
        fbScore = 0;
        
        document.getElementById('fillblankGame').style.display = 'block';
        document.getElementById('fbScore').textContent = fbScore;
        document.getElementById('fbProgress').textContent = 1;
        document.getElementById('fbFeedback').innerHTML = '';
        
        showFillBlankQuestion();
    }

    function showFillBlankQuestion() {
        const question = fillBlankQuestions[fbIndex];
        const sentenceEl = document.getElementById('fbSentence');
        const optionsEl = document.getElementById('fbOptions');
        const feedbackEl = document.getElementById('fbFeedback');
        
        // Display sentence with blank
        const sentenceWithBlank = question.sentence.replace('_____', '<span class="blank-space">_____</span>');
        sentenceEl.innerHTML = `
            <div class="fb-number">Soal ${fbIndex + 1} dari ${fillBlankQuestions.length}</div>
            <p class="fb-text">${sentenceWithBlank}</p>
        `;
        
        // Shuffle and display options
        const shuffledOptions = shuffleArray([...question.options]);
        optionsEl.innerHTML = shuffledOptions.map(option => `
            <button class="fb-option" onclick="selectFillBlankAnswer('${option}')">${option}</button>
        `).join('');
        
        feedbackEl.innerHTML = '';
    }

    function selectFillBlankAnswer(answer) {
        const question = fillBlankQuestions[fbIndex];
        const feedbackEl = document.getElementById('fbFeedback');
        const buttons = document.querySelectorAll('.fb-option');
        
        // Disable all buttons
        buttons.forEach(btn => {
            btn.disabled = true;
            if (btn.textContent === question.answer) {
                btn.classList.add('correct');
            } else if (btn.textContent === answer && answer !== question.answer) {
                btn.classList.add('wrong');
            }
        });
        
        const isCorrect = answer.toLowerCase() === question.answer.toLowerCase();
        
        if (isCorrect) {
            fbScore += 12;
            document.getElementById('fbScore').textContent = fbScore;
            feedbackEl.innerHTML = `
                <div class="feedback correct">
                    <i class="fas fa-check-circle"></i>
                    <div>
                        <strong>Benar!</strong>
                        <p>Jawaban yang tepat adalah "${question.answer}"</p>
                    </div>
                </div>
            `;
        } else {
            feedbackEl.innerHTML = `
                <div class="feedback wrong">
                    <i class="fas fa-times-circle"></i>
                    <div>
                        <strong>Salah!</strong>
                        <p>Jawaban yang benar adalah "${question.answer}"</p>
                    </div>
                </div>
            `;
        }
        
        // Update blank with answer
        const blankEl = document.querySelector('.blank-space');
        if (blankEl) {
            blankEl.textContent = question.answer;
            blankEl.classList.add('filled');
        }
        
        // Next question or finish
        setTimeout(() => {
            fbIndex++;
            if (fbIndex < fillBlankQuestions.length) {
                document.getElementById('fbProgress').textContent = fbIndex + 1;
                showFillBlankQuestion();
            } else {
                document.getElementById('fillblankGame').style.display = 'none';
                showGameResult(fbScore, 96, 'fillblank'); // 8 questions * 12 points = 96 max
            }
        }, 2000);
    }

    // Custom Game Alert Function
    function showGameAlert(type, title, message, buttonText, callback) {
        // Remove existing alert if any
        const existingAlert = document.querySelector('.game-alert-overlay');
        if (existingAlert) {
            existingAlert.remove();
        }

        // Create alert overlay
        const overlay = document.createElement('div');
        overlay.className = 'game-alert-overlay';
        
        // Determine icon based on type
        let iconClass = '';
        let icon = '';
        if (type === 'success') {
            iconClass = 'success';
            icon = '<i class="fas fa-check-circle"></i>';
        } else if (type === 'error') {
            iconClass = 'error';
            icon = '<i class="fas fa-times-circle"></i>';
        } else {
            iconClass = 'info';
            icon = '<i class="fas fa-info-circle"></i>';
        }

        overlay.innerHTML = `
            <div class="game-alert">
                <div class="game-alert-icon ${iconClass}">
                    ${icon}
                </div>
                <h4>${title}</h4>
                <p>${message}</p>
                <button class="game-alert-btn ${type === 'success' ? 'success' : ''}">${buttonText}</button>
            </div>
        `;

        document.body.appendChild(overlay);

        // Add click handler to button
        const btn = overlay.querySelector('.game-alert-btn');
        btn.addEventListener('click', () => {
            overlay.remove();
            if (callback) {
                callback();
            }
        });

        // Close on overlay click (outside alert box)
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) {
                overlay.remove();
                if (callback) {
                    callback();
                }
            }
        });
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
        
        // Save to leaderboard first
        saveToLeaderboard(gameType, score);
        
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
            messageEl.textContent = `Hebat ${playerName}! Kamu menguasai materi dengan sangat baik!`;
        } else if (percentage >= 60) {
            iconEl.innerHTML = '<i class="fas fa-medal"></i>';
            iconEl.style.background = 'linear-gradient(135deg, #3498db, #2980b9)';
            titleEl.textContent = 'Bagus! 👍';
            messageEl.textContent = `Keren ${playerName}! Kamu sudah memahami sebagian besar materi.`;
        } else if (percentage >= 40) {
            iconEl.innerHTML = '<i class="fas fa-star-half-alt"></i>';
            iconEl.style.background = 'linear-gradient(135deg, #27ae60, #2ecc71)';
            titleEl.textContent = 'Cukup Baik';
            messageEl.textContent = `Semangat ${playerName}! Terus belajar untuk hasil yang lebih baik!`;
        } else {
            iconEl.innerHTML = '<i class="fas fa-book-reader"></i>';
            iconEl.style.background = 'linear-gradient(135deg, #e74c3c, #c0392b)';
            titleEl.textContent = 'Perlu Belajar Lagi';
            messageEl.textContent = `Jangan menyerah ${playerName}! Baca kembali materi dan coba lagi ya!`;
        }
        
        // Show result leaderboard
        renderResultLeaderboard(gameType, score);
    }

    // Restart current game
    function restartGame() {
        document.getElementById('gameResult').style.display = 'none';
        
        if (currentGame) {
            // If player name exists, start directly, otherwise show name input
            if (playerName) {
                startGame(currentGame);
            } else {
                showNameInput(currentGame);
            }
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
        restartGame: restartGame,
        showNameInput: showNameInput,
        hideNameInput: hideNameInput,
        confirmNameAndStart: confirmNameAndStart,
        showLeaderboard: showLeaderboard,
        hideLeaderboard: hideLeaderboard,
        switchLeaderboard: switchLeaderboard,
        answerTrueFalse: answerTrueFalse,
        selectFillBlankAnswer: selectFillBlankAnswer
    };
})();

// Expose to global scope for onclick handlers
window.startGame = GameModule.startGame;
window.backToMenu = GameModule.backToMenu;
window.checkDragDropAnswer = GameModule.checkDragDropAnswer;
window.restartGame = GameModule.restartGame;
window.showNameInput = GameModule.showNameInput;
window.hideNameInput = GameModule.hideNameInput;
window.confirmNameAndStart = GameModule.confirmNameAndStart;
window.showLeaderboard = GameModule.showLeaderboard;
window.hideLeaderboard = GameModule.hideLeaderboard;
window.switchLeaderboard = GameModule.switchLeaderboard;
window.answerTrueFalse = GameModule.answerTrueFalse;
window.selectFillBlankAnswer = GameModule.selectFillBlankAnswer;

// Initialize event listeners when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    console.log('Game module loaded');
    
    // Add click listener to start button as backup
    const startBtn = document.querySelector('.name-start-btn');
    if (startBtn) {
        startBtn.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('Start button clicked via addEventListener');
            GameModule.confirmNameAndStart();
        });
    }
});
