// Game Lempar Dadu - Dicee Challenge
document.addEventListener('DOMContentLoaded', function() {
    const playButton = document.getElementById('playBtn');
    const resultDisplay = document.getElementById('result');
    const dice1 = document.querySelector('.img1');
    const dice2 = document.querySelector('.img2');

    // Event listener untuk tombol Play
    playButton.addEventListener('click', function() {
        playGame();
    });

    function playGame() {
        // Disable tombol sementara untuk mencegah spam click
        playButton.disabled = true;
        playButton.textContent = 'Rolling...';
        
        // Animasi rolling dengan beberapa perubahan gambar cepat
        let rollCount = 0;
        const maxRolls = 10;
        
        const rollAnimation = setInterval(() => {
            // Generate random numbers untuk animasi
            const tempRoll1 = Math.floor(Math.random() * 6) + 1;
            const tempRoll2 = Math.floor(Math.random() * 6) + 1;
            
            dice1.src = `images/dice${tempRoll1}.png`;
            dice2.src = `images/dice${tempRoll2}.png`;
            
            rollCount++;
            
            if (rollCount >= maxRolls) {
                clearInterval(rollAnimation);
                
                // Final roll untuk menentukan pemenang
                const finalRoll1 = Math.floor(Math.random() * 6) + 1;
                const finalRoll2 = Math.floor(Math.random() * 6) + 1;
                
                dice1.src = `images/dice${finalRoll1}.png`;
                dice2.src = `images/dice${finalRoll2}.png`;
                
                // Determine winner
                setTimeout(() => {
                    determineWinner(finalRoll1, finalRoll2);
                    
                    // Re-enable tombol
                    playButton.disabled = false;
                    playButton.textContent = 'PLAY AGAIN';
                }, 500);
            }
        }, 100);
    }

    function determineWinner(roll1, roll2) {
        let message = '';
        
        if (roll1 > roll2) {
            message = `Player 1 Menang!<br>Player 1: ${roll1} vs Player 2: ${roll2}`;
            addWinnerEffect(dice1);
        } else if (roll2 > roll1) {
            message = `Player 2 Menang!<br>Player 1: ${roll1} vs Player 2: ${roll2}`;
            addWinnerEffect(dice2);
        } else {
            message = `Seri!<br>Player 1: ${roll1} vs Player 2: ${roll2}`;
            addTieEffect();
        }
        
        resultDisplay.innerHTML = message;
    }

    function addWinnerEffect(winnerDice) {
        // Tambahkan efek berkedip pada dadu pemenang
        winnerDice.style.transform = 'scale(1.1)';
        winnerDice.style.filter = 'drop-shadow(0 0 20px #4ECCA3)';
        
        setTimeout(() => {
            winnerDice.style.transform = 'scale(1)';
            winnerDice.style.filter = 'none';
        }, 2000);
    }

    function addTieEffect() {
        // Efek untuk seri - kedua dadu berkedip
        dice1.style.transform = 'scale(1.05)';
        dice2.style.transform = 'scale(1.05)';
        dice1.style.filter = 'drop-shadow(0 0 15px #FFD700)';
        dice2.style.filter = 'drop-shadow(0 0 15px #FFD700)';
        
        setTimeout(() => {
            dice1.style.transform = 'scale(1)';
            dice2.style.transform = 'scale(1)';
            dice1.style.filter = 'none';
            dice2.style.filter = 'none';
        }, 2000);
    }

    // Tambahkan efek hover pada dadu
    dice1.addEventListener('mouseenter', function() {
        if (!playButton.disabled) {
            this.style.transform = 'scale(1.05)';
        }
    });

    dice1.addEventListener('mouseleave', function() {
        if (!playButton.disabled) {
            this.style.transform = 'scale(1)';
        }
    });

    dice2.addEventListener('mouseenter', function() {
        if (!playButton.disabled) {
            this.style.transform = 'scale(1.05)';
        }
    });

    dice2.addEventListener('mouseleave', function() {
        if (!playButton.disabled) {
            this.style.transform = 'scale(1)';
        }
    });
});