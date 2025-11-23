document.addEventListener('DOMContentLoaded', () => {

    // --- Modal Logic ---
    const modal = document.getElementById('intro-modal');
    const modalContent = document.querySelector('.modal-content');
    const enterBtn = document.getElementById('enter-btn');
    const mainContent = document.getElementById('main-content');
    const bgMusic = new Audio('assets/music.mp3'); // Optional

    // Add floating animation to text initially
    const modalTitle = document.querySelector('.modal-title');
    const modalSubtitle = document.querySelector('.modal-subtitle');
    if (modalTitle) modalTitle.classList.add('floating-text');
    if (modalSubtitle) modalSubtitle.classList.add('floating-text');

    if (enterBtn) {
        enterBtn.addEventListener('click', () => {
            // 1. Text Exit Animation
            if (modalTitle) modalTitle.classList.remove('floating-text');
            if (modalSubtitle) modalSubtitle.classList.remove('floating-text');
            if (modalContent) modalContent.classList.add('text-exit');

            // 2. Release Balloons
            createBalloons();

            // 3. Hide Modal after animation
            setTimeout(() => {
                if (modal) modal.classList.add('hidden');
                if (mainContent) mainContent.classList.remove('hidden');
                // bgMusic.play().catch(e => console.log("Audio play failed:", e));
            }, 800); // Wait for zoomOutUp animation
        });
    }

    function createBalloons() {
        const colors = ['#ff8fa3', '#ff4d6d', '#a64d79', '#d4af37', '#ffffff'];
        const balloonCount = 30;

        for (let i = 0; i < balloonCount; i++) {
            const balloon = document.createElement('div');
            balloon.classList.add('balloon');

            // Random properties
            const randomColor = colors[Math.floor(Math.random() * colors.length)];
            const randomLeft = Math.floor(Math.random() * 100); // 0-100vw
            const randomDuration = Math.floor(Math.random() * 3) + 4; // 4-7s
            const randomDelay = Math.random() * 2; // 0-2s delay

            balloon.style.backgroundColor = randomColor;
            balloon.style.left = `${randomLeft}vw`;
            balloon.style.animationDuration = `${randomDuration}s`;
            balloon.style.animationDelay = `${randomDelay}s`;

            document.body.appendChild(balloon);

            // Cleanup
            setTimeout(() => {
                balloon.remove();
            }, (randomDuration + randomDelay) * 1000);
        }
    }

    // --- Scroll Animations ---
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.photo-card, .romantic-message, .age-section');
    animatedElements.forEach(el => observer.observe(el));


    // --- Tic Tac Toe Logic ---
    const board = ['', '', '', '', '', '', '', '', ''];
    const cells = document.querySelectorAll('.cell');
    const gameStatus = document.getElementById('game-status');
    const gameContainer = document.getElementById('game-container');
    const ageDisplay = document.getElementById('age-display');
    let gameActive = true;
    let currentPlayer = 'X'; // User is X

    const winningConditions = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
        [0, 3, 6], [1, 4, 7], [2, 5, 8], // Cols
        [0, 4, 8], [2, 4, 6]             // Diagonals
    ];

    function checkWin() {
        let roundWon = false;
        for (let i = 0; i <= 7; i++) {
            const winCondition = winningConditions[i];
            let a = board[winCondition[0]];
            let b = board[winCondition[1]];
            let c = board[winCondition[2]];
            if (a === '' || b === '' || c === '') continue;
            if (a === b && b === c) {
                roundWon = true;
                break;
            }
        }

        if (roundWon) {
            gameStatus.innerText = `¡Ganaste! 🎉`;
            gameActive = false;
            setTimeout(unlockSurprise, 1000);
            return true;
        }

        if (!board.includes('')) {
            gameStatus.innerText = 'Empate. Intenta de nuevo.';
            setTimeout(resetGame, 1500);
            return true;
        }
        return false;
    }

    function handleCellClick(clickedCellEvent) {
        const clickedCell = clickedCellEvent.target;
        const clickedCellIndex = parseInt(clickedCell.getAttribute('data-index'));

        if (board[clickedCellIndex] !== '' || !gameActive || currentPlayer !== 'X') {
            return;
        }

        updateCell(clickedCell, clickedCellIndex, currentPlayer);
        if (!checkWin()) {
            currentPlayer = 'O';
            gameStatus.innerText = 'Turno de la IA...';
            setTimeout(aiMove, 500); // Delay for realism
        }
    }

    function updateCell(cell, index, player) {
        board[index] = player;
        cell.innerText = player === 'X' ? '❤️' : '⭐'; // Cute icons
        cell.classList.add('taken');
    }

    function aiMove() {
        if (!gameActive) return;

        // Simple AI: Pick a random empty spot
        const emptyIndices = board.map((val, idx) => val === '' ? idx : null).filter(val => val !== null);

        if (emptyIndices.length > 0) {
            const randomIndex = emptyIndices[Math.floor(Math.random() * emptyIndices.length)];
            const cell = document.querySelector(`.cell[data-index="${randomIndex}"]`);
            updateCell(cell, randomIndex, 'O');

            if (!checkWin()) {
                currentPlayer = 'X';
                gameStatus.innerText = 'Tu turno (❤️)';
            }
        }
    }

    function resetGame() {
        board.fill('');
        gameActive = true;
        currentPlayer = 'X';
        gameStatus.innerText = 'Tu turno (❤️)';
        cells.forEach(cell => {
            cell.innerText = '';
            cell.classList.remove('taken');
        });
    }

    function unlockSurprise() {
        gameContainer.style.display = 'none';
        ageDisplay.style.display = 'block';
        calculateAge();
    }

    cells.forEach(cell => cell.addEventListener('click', handleCellClick));


    // --- Age Calculator ---
    function calculateAge() {
        const birthDate = new Date('2004-11-23T00:00:00');
        const now = new Date();

        let years = now.getFullYear() - birthDate.getFullYear();
        let months = now.getMonth() - birthDate.getMonth();
        let days = now.getDate() - birthDate.getDate();

        // Adjust for negative months/days
        if (days < 0) {
            months--;
            // Get days in previous month
            const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0);
            days += prevMonth.getDate();
        }
        if (months < 0) {
            years--;
            months += 12;
        }

        const weeks = Math.floor(days / 7);
        days = days % 7;

        animateValue("years", 0, years, 2000);
        animateValue("months", 0, months, 2000);
        animateValue("weeks", 0, weeks, 2000);
        animateValue("days", 0, days, 2000);
    }

    function animateValue(id, start, end, duration) {
        const obj = document.getElementById(id);
        if (!obj) return;
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            obj.innerHTML = Math.floor(progress * (end - start) + start);
            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        window.requestAnimationFrame(step);
    }

});
