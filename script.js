const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
let shuffledLetters = shuffle(letters.split(''));
let currentIndex = 0;
let currentLetter = shuffledLetters[currentIndex];
let options = [];
let isMatchingMode = false;
let matchingIndex = 0;
let completedSoundRound = false;

function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function generateOptions(correct) {
    options = [correct];
    while (options.length < 3) {
        const randomLetter = letters[Math.floor(Math.random() * letters.length)];
        if (!options.includes(randomLetter)) {
            options.push(randomLetter);
        }
    }
    options = shuffle(options);
}

function setupRound() {
    const letterDisplay = document.getElementById('letter-display');
    const playSoundBtn = document.getElementById('play-sound');
    const instruction = document.getElementById('instruction');

    if (isMatchingMode) {
        letterDisplay.style.display = 'block';
        letterDisplay.textContent = currentLetter; // capital
        playSoundBtn.style.display = 'none';
        instruction.textContent = 'Match the capital letter to its lowercase version!';
        // options lowercase
        options = [currentLetter.toLowerCase()];
        while (options.length < 3) {
            const randomLower = letters[Math.floor(Math.random() * letters.length)].toLowerCase();
            if (!options.includes(randomLower)) {
                options.push(randomLower);
            }
        }
        options = shuffle(options);
    } else {
        letterDisplay.style.display = 'none';
        playSoundBtn.style.display = 'block';
        instruction.textContent = 'Listen to the letter sound and click the correct letter!';
        generateOptions(currentLetter);
    }

    const optionsDiv = document.getElementById('options');
    optionsDiv.innerHTML = '';
    options.forEach(letter => {
        const button = document.createElement('button');
        button.className = 'option';
        button.textContent = letter;
        button.addEventListener('click', () => checkAnswer(letter));
        optionsDiv.appendChild(button);
    });
    document.getElementById('feedback').textContent = '';
    document.getElementById('next').style.display = 'none';
}

function playSound() {
    const utterance = new SpeechSynthesisUtterance(currentLetter);
    window.speechSynthesis.speak(utterance);
}

function speakFeedback(message) {
    const utterance = new SpeechSynthesisUtterance(message);
    window.speechSynthesis.speak(utterance);
}

function checkAnswer(selected) {
    const feedback = document.getElementById('feedback');
    let isCorrect;
    if (isMatchingMode) {
        isCorrect = selected === currentLetter.toLowerCase();
    } else {
        isCorrect = selected === currentLetter;
    }

    if (isCorrect) {
        feedback.textContent = 'Correct! Great job!';
        feedback.style.color = 'green';
        speakFeedback('good job');
    } else {
        feedback.textContent = 'Oops! Try again.';
        feedback.style.color = 'red';
        speakFeedback('oops try again');
        return;
    }
    document.getElementById('next').style.display = 'block';
}

function nextLetter() {
    if (isMatchingMode) {
        matchingIndex++;
        if (matchingIndex >= letters.length) {
            // Restart the whole game
            isMatchingMode = false;
            completedSoundRound = false;
            currentIndex = 0;
            shuffledLetters = shuffle(letters.split(''));
            currentLetter = shuffledLetters[currentIndex];
        } else {
            currentLetter = letters[matchingIndex];
        }
    } else {
        currentIndex = (currentIndex + 1) % shuffledLetters.length;
        if (currentIndex === 0) {
            if (!completedSoundRound) {
                completedSoundRound = true;
            } else {
                // Switch to matching mode
                isMatchingMode = true;
                matchingIndex = 0;
                currentLetter = letters[matchingIndex]; // capital
                setupRound();
                return;
            }
        }
        currentLetter = shuffledLetters[currentIndex];
    }
    setupRound();
}

document.getElementById('play-sound').addEventListener('click', playSound);
document.getElementById('next').addEventListener('click', nextLetter);

// Initialize the game
setupRound();