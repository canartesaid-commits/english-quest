/* =========================================================
   🕵️ ENGLISH QUEST - THE MISSING TROPHY
   SCRIPT COMPLETO
   ========================================================= */


/* =========================================================
   🎮 VARIABLES DEL JUEGO
   ========================================================= */

let score = 0;
let lives = 3;


/* =========================================================
   🔎 MISIÓN 1
   ========================================================= */

let cluesFound = 0;

let foundClues = {
    box: false,
    footprints: false,
    note: false
};


/* =========================================================
   🕵️ MISIÓN 2
   ========================================================= */

let suspectsFound = 0;

let investigatedSuspects = {
    peter: false,
    teacher: false,
    said: false
};


/* =========================================================
   🧩 MISIÓN 3
   ========================================================= */

let finalChallengesCompleted = 0;

let completedFinalChallenges = {
    note: false,
    camera: false,
    trophy: false
};


/* =========================================================
   🔊 SISTEMA DE AUDIO
   ========================================================= */

let audioContext = null;
let musicPlaying = false;
let musicTimer = null;
let musicGain = null;


/* =========================================================
   🎧 CREAR AUDIO
   ========================================================= */

function createAudioContext() {

    if (!audioContext) {

        try {

            audioContext = new (
                window.AudioContext ||
                window.webkitAudioContext
            )();

        }

        catch (error) {

            console.log("Audio error:", error);

            return null;

        }

    }

    if (
        audioContext.state === "suspended"
    ) {

        audioContext.resume();

    }

    return audioContext;
}


/* =========================================================
   🎵 INICIAR MÚSICA FUNKY
   ========================================================= */

function startDetectiveMusic() {

    if (musicPlaying) {
        return;
    }

    const ctx = createAudioContext();

    if (!ctx) {
        return;
    }


    if (!musicGain) {

        musicGain =
            ctx.createGain();

        musicGain.connect(
            ctx.destination
        );

    }


    /* 🔊 Volumen de la música */

    musicGain.gain.setValueAtTime(
        0.14,
        ctx.currentTime
    );


    musicPlaying = true;

    playDetectiveLoop();

}


/* =========================================================
   🎷 NOTA FUNKY
   ========================================================= */

function playFunkyNote(
    frequency,
    startTime,
    duration,
    volume = 0.20,
    type = "square"
) {

    if (!audioContext) {
        return;
    }


    const oscillator =
        audioContext.createOscillator();

    const gain =
        audioContext.createGain();


    oscillator.type = type;


    oscillator.frequency.setValueAtTime(
        frequency,
        startTime
    );


    gain.gain.setValueAtTime(
        0.001,
        startTime
    );


    gain.gain.linearRampToValueAtTime(
        volume,
        startTime + 0.015
    );


    gain.gain.exponentialRampToValueAtTime(
        0.001,
        startTime + duration
    );


    oscillator.connect(gain);

    gain.connect(musicGain);


    oscillator.start(startTime);

    oscillator.stop(
        startTime + duration + 0.02
    );

}


/* =========================================================
   🎸 BAJO FUNKY
   ========================================================= */

function playFunkyBass(
    frequency,
    startTime,
    duration = 0.30
) {

    playFunkyNote(
        frequency,
        startTime,
        duration,
        0.42,
        "sawtooth"
    );

}


/* =========================================================
   🥁 GOLPE FUNKY
   ========================================================= */

function playFunkyBeat(
    startTime,
    strength = 0.35
) {

    if (!audioContext) {
        return;
    }


    const oscillator =
        audioContext.createOscillator();

    const gain =
        audioContext.createGain();


    oscillator.type = "triangle";


    oscillator.frequency.setValueAtTime(
        130,
        startTime
    );


    oscillator.frequency.exponentialRampToValueAtTime(
        48,
        startTime + 0.11
    );


    gain.gain.setValueAtTime(
        strength,
        startTime
    );


    gain.gain.exponentialRampToValueAtTime(
        0.001,
        startTime + 0.13
    );


    oscillator.connect(gain);

    gain.connect(musicGain);


    oscillator.start(startTime);

    oscillator.stop(
        startTime + 0.15
    );

}


/* =========================================================
   👣 GOLPE CORTO
   ========================================================= */

function playShortHit(startTime) {

    if (!audioContext) {
        return;
    }


    const oscillator =
        audioContext.createOscillator();

    const gain =
        audioContext.createGain();


    oscillator.type = "square";


    oscillator.frequency.setValueAtTime(
        180,
        startTime
    );


    oscillator.frequency.exponentialRampToValueAtTime(
        75,
        startTime + 0.08
    );


    gain.gain.setValueAtTime(
        0.24,
        startTime
    );


    gain.gain.exponentialRampToValueAtTime(
        0.001,
        startTime + 0.10
    );


    oscillator.connect(gain);

    gain.connect(musicGain);


    oscillator.start(startTime);

    oscillator.stop(
        startTime + 0.12
    );

}


/* =========================================================
   🕵️ LOOP DE MÚSICA
   ========================================================= */

function playDetectiveLoop() {

    if (
        !musicPlaying ||
        !audioContext ||
        !musicGain
    ) {
        return;
    }


    const melody = [

        293.66,
        293.66,
        349.23,
        392.00,

        349.23,
        293.66,
        261.63,
        293.66,

        392.00,
        392.00,
        466.16,
        523.25,

        466.16,
        392.00,
        349.23,
        293.66,

        293.66,
        349.23,
        392.00,
        466.16,

        392.00,
        349.23,
        293.66,
        261.63,

        293.66,
        349.23,
        392.00,
        349.23,

        293.66,
        261.63,
        293.66,
        196.00

    ];


    const bass = [

        73.42,
        73.42,
        87.31,
        98.00,

        87.31,
        73.42,
        65.41,
        73.42,

        98.00,
        98.00,
        116.54,
        130.81,

        116.54,
        98.00,
        87.31,
        73.42,

        73.42,
        87.31,
        98.00,
        116.54,

        98.00,
        87.31,
        73.42,
        65.41,

        73.42,
        87.31,
        98.00,
        87.31,

        73.42,
        65.41,
        73.42,
        55.00

    ];


    const beatPattern = [

        true,
        false,
        true,
        true,

        false,
        true,
        false,
        true,

        true,
        false,
        true,
        true,

        false,
        true,
        true,
        false,

        true,
        false,
        true,
        true,

        false,
        true,
        false,
        true,

        true,
        false,
        true,
        false,

        true,
        true,
        true,
        true

    ];


    const startTime =
        audioContext.currentTime + 0.05;


    const step = 0.27;


    for (
        let i = 0;
        i < melody.length;
        i++
    ) {

        const time =
            startTime + (i * step);


        playFunkyNote(
            melody[i],
            time,
            0.20,
            0.21,
            "square"
        );


        playFunkyBass(
            bass[i],
            time,
            0.24
        );


        if (beatPattern[i]) {

            playFunkyBeat(
                time,
                0.38
            );

        }


        if (
            i === 3 ||
            i === 7 ||
            i === 11 ||
            i === 15 ||
            i === 19 ||
            i === 23 ||
            i === 27 ||
            i === 31
        ) {

            playShortHit(
                time + 0.08
            );

        }

    }


    const loopDuration =
        melody.length * step;


    musicTimer = setTimeout(
        function() {

            playDetectiveLoop();

        },
        (loopDuration * 1000) - 60
    );

}


/* =========================================================
   🔇 DETENER MÚSICA
   ========================================================= */

function stopDetectiveMusic() {

    musicPlaying = false;


    if (musicTimer) {

        clearTimeout(
            musicTimer
        );

        musicTimer = null;

    }


    if (
        musicGain &&
        audioContext
    ) {

        try {

            musicGain.gain.cancelScheduledValues(
                audioContext.currentTime
            );

            musicGain.gain.setValueAtTime(
                0,
                audioContext.currentTime
            );

        }

        catch (error) {

            console.log(
                "Music stop error:",
                error
            );

        }

    }

}


/* =========================================================
   🖱️ SONIDO DE BOTÓN
   ========================================================= */

function playButtonSound() {

    const ctx =
        createAudioContext();

    if (!ctx) {
        return;
    }


    const oscillator =
        ctx.createOscillator();

    const gain =
        ctx.createGain();


    oscillator.type = "square";


    oscillator.frequency.setValueAtTime(
        520,
        ctx.currentTime
    );


    oscillator.frequency.exponentialRampToValueAtTime(
        700,
        ctx.currentTime + 0.06
    );


    gain.gain.setValueAtTime(
        0.001,
        ctx.currentTime
    );


    gain.gain.linearRampToValueAtTime(
        0.16,
        ctx.currentTime + 0.01
    );


    gain.gain.exponentialRampToValueAtTime(
        0.001,
        ctx.currentTime + 0.08
    );


    oscillator.connect(gain);

    gain.connect(ctx.destination);


    oscillator.start();

    oscillator.stop(
        ctx.currentTime + 0.10
    );

}


/* =========================================================
   ✅ SONIDO CORRECTO
   ========================================================= */

function playCorrectSound() {

    const ctx =
        createAudioContext();

    if (!ctx) {
        return;
    }


    const notes = [
        523.25,
        659.25,
        783.99
    ];


    notes.forEach(
        function(frequency, index) {

            const start =
                ctx.currentTime +
                (index * 0.10);


            const oscillator =
                ctx.createOscillator();

            const gain =
                ctx.createGain();


            oscillator.type = "triangle";


            oscillator.frequency.setValueAtTime(
                frequency,
                start
            );


            gain.gain.setValueAtTime(
                0.001,
                start
            );


            gain.gain.linearRampToValueAtTime(
                0.22,
                start + 0.02
            );


            gain.gain.exponentialRampToValueAtTime(
                0.001,
                start + 0.20
            );


            oscillator.connect(gain);

            gain.connect(ctx.destination);


            oscillator.start(start);

            oscillator.stop(
                start + 0.22
            );

        }
    );

}


/* =========================================================
   ❌ SONIDO INCORRECTO
   ========================================================= */

function playWrongSound() {

    const ctx =
        createAudioContext();

    if (!ctx) {
        return;
    }


    const oscillator =
        ctx.createOscillator();

    const gain =
        ctx.createGain();


    oscillator.type = "sawtooth";


    oscillator.frequency.setValueAtTime(
        220,
        ctx.currentTime
    );


    oscillator.frequency.exponentialRampToValueAtTime(
        110,
        ctx.currentTime + 0.22
    );


    gain.gain.setValueAtTime(
        0.001,
        ctx.currentTime
    );


    gain.gain.linearRampToValueAtTime(
        0.20,
        ctx.currentTime + 0.02
    );


    gain.gain.exponentialRampToValueAtTime(
        0.001,
        ctx.currentTime + 0.25
    );


    oscillator.connect(gain);

    gain.connect(ctx.destination);


    oscillator.start();

    oscillator.stop(
        ctx.currentTime + 0.27
    );

}


/* =========================================================
   🏆 SONIDO DE VICTORIA
   ========================================================= */

function playVictorySound() {

    const ctx =
        createAudioContext();

    if (!ctx) {
        return;
    }


    const melody = [

        {
            frequency: 523.25,
            time: 0
        },

        {
            frequency: 659.25,
            time: 0.13
        },

        {
            frequency: 783.99,
            time: 0.26
        },

        {
            frequency: 1046.50,
            time: 0.42
        }

    ];


    melody.forEach(
        function(note) {

            const start =
                ctx.currentTime +
                note.time;


            const oscillator =
                ctx.createOscillator();

            const gain =
                ctx.createGain();


            oscillator.type = "triangle";


            oscillator.frequency.setValueAtTime(
                note.frequency,
                start
            );


            gain.gain.setValueAtTime(
                0.001,
                start
            );


            gain.gain.linearRampToValueAtTime(
                0.25,
                start + 0.02
            );


            gain.gain.exponentialRampToValueAtTime(
                0.001,
                start + 0.50
            );


            oscillator.connect(gain);

            gain.connect(ctx.destination);


            oscillator.start(start);

            oscillator.stop(
                start + 0.55
            );

        }
    );

}


/* =========================================================
   💔 SONIDO GAME OVER
   ========================================================= */

function playGameOverSound() {

    const ctx =
        createAudioContext();

    if (!ctx) {
        return;
    }


    const notes = [
        392.00,
        329.63,
        261.63,
        196.00
    ];


    notes.forEach(
        function(frequency, index) {

            const start =
                ctx.currentTime +
                (index * 0.18);


            const oscillator =
                ctx.createOscillator();

            const gain =
                ctx.createGain();


            oscillator.type = "sawtooth";


            oscillator.frequency.setValueAtTime(
                frequency,
                start
            );


            gain.gain.setValueAtTime(
                0.001,
                start
            );


            gain.gain.linearRampToValueAtTime(
                0.16,
                start + 0.02
            );


            gain.gain.exponentialRampToValueAtTime(
                0.001,
                start + 0.30
            );


            oscillator.connect(gain);

            gain.connect(ctx.destination);


            oscillator.start(start);

            oscillator.stop(
                start + 0.33
            );

        }
    );

}


/* =========================================================
   🖱️ SONIDO GENERAL DE BOTONES
   ========================================================= */

document.addEventListener(
    "click",
    function(event) {

        const button =
            event.target.closest("button");


        if (!button) {
            return;
        }


        if (button.disabled) {
            return;
        }


        const action =
            button.getAttribute("onclick") || "";


        /*
           Los botones de respuestas tienen
           su propio sonido correcto/incorrecto.
        */

        if (
            action.includes("checkAnswer") ||
            action.includes("checkSuspect") ||
            action.includes("checkFinalAnswer")
        ) {

            return;

        }


        playButtonSound();

    }
);


/* =========================================================
   🎮 INICIAR JUEGO
   ========================================================= */

function startGame() {

    resetGame();


    document.getElementById(
        "startScreen"
    ).style.display = "none";


    document.getElementById(
        "mission1"
    ).style.display = "block";


    document.getElementById(
        "mission2"
    ).style.display = "none";


    document.getElementById(
        "mission3"
    ).style.display = "none";


    document.getElementById(
        "gameOver"
    ).style.display = "none";


    startDetectiveMusic();

}


/* =========================================================
   🔄 REINICIAR JUEGO
   ========================================================= */

function resetGame() {

    score = 0;

    lives = 3;

    cluesFound = 0;

    suspectsFound = 0;

    finalChallengesCompleted = 0;


    foundClues = {

        box: false,
        footprints: false,
        note: false

    };


    investigatedSuspects = {

        peter: false,
        teacher: false,
        said: false

    };


    completedFinalChallenges = {

        note: false,
        camera: false,
        trophy: false

    };


    document.getElementById(
        "score"
    ).innerHTML = "0";


    document.getElementById(
        "lives"
    ).innerHTML = "3";


    document.getElementById(
        "score2"
    ).innerHTML = "0";


    document.getElementById(
        "lives2"
    ).innerHTML = "3";


    document.getElementById(
        "score3"
    ).innerHTML = "0";


    document.getElementById(
        "lives3"
    ).innerHTML = "3";


    document.getElementById(
        "clues"
    ).style.display = "flex";


    document.getElementById(
        "challenge"
    ).style.display = "none";


    document.getElementById(
        "missionComplete"
    ).style.display = "none";


    document.getElementById(
        "suspects"
    ).style.display = "flex";


    document.getElementById(
        "suspectChallenge"
    ).style.display = "none";


    document.getElementById(
        "mission2Complete"
    ).style.display = "none";


    document.getElementById(
        "mission3Challenges"
    ).style.display = "flex";


    document.getElementById(
        "finalChallenge"
    ).style.display = "none";


    document.getElementById(
        "mysterySolved"
    ).style.display = "none";


    document.getElementById(
        "gameOver"
    ).style.display = "none";


    document.getElementById(
        "result"
    ).innerHTML = "";


    document.getElementById(
        "suspectResult"
    ).innerHTML = "";


    document.getElementById(
        "finalResult"
    ).innerHTML = "";


    resetClueButtons();

    resetSuspectButtons();

    resetFinalChallengeButtons();

}


/* =========================================================
   🔎 MISIÓN 1 - ENCONTRAR PISTA
   ========================================================= */

function findClue(clue) {

    if (lives <= 0) {
        return;
    }


    if (foundClues[clue] === true) {
        return;
    }


    document.getElementById(
        "clues"
    ).style.display = "none";


    document.getElementById(
        "challenge"
    ).style.display = "block";


    document.getElementById(
        "result"
    ).innerHTML = "";


    let title =
        document.getElementById(
            "challengeTitle"
        );


    let question =
        document.getElementById(
            "challengeQuestion"
        );


    let answers =
        document.getElementById(
            "answers"
        );


    if (clue === "box") {

        title.innerHTML =
            "📦 Empty Box";


        question.innerHTML =
            "The empty box was found near the classroom door.<br><br>" +
            "What is the correct Passive Voice sentence?";


        answers.innerHTML = `

            <button onclick="checkAnswer(true, 'box')">
                The box was left near the door.
            </button>

            <button onclick="checkAnswer(false, 'box')">
                The box left near the door.
            </button>

        `;

    }


    else if (clue === "footprints") {

        title.innerHTML =
            "👟 Footprints";


        question.innerHTML =
            "You found footprints near the trophy cabinet.<br><br>" +
            "What happened?";


        answers.innerHTML = `

            <button onclick="checkAnswer(true, 'footprints')">
                The footprints were left near the cabinet.
            </button>

            <button onclick="checkAnswer(false, 'footprints')">
                The footprints left near the cabinet.
            </button>

        `;

    }


    else if (clue === "note") {

        title.innerHTML =
            "📄 Mysterious Note";


        question.innerHTML =
            "The note contains an important message.<br><br>" +
            "Choose the correct Passive Voice sentence.";


        answers.innerHTML = `

            <button onclick="checkAnswer(true, 'note')">
                The trophy was taken from the office.
            </button>

            <button onclick="checkAnswer(false, 'note')">
                The trophy took the office.
            </button>

        `;

    }

}


/* =========================================================
   🔎 MISIÓN 1 - RESPUESTA
   ========================================================= */

function checkAnswer(correct, clue) {

    if (lives <= 0) {
        return;
    }


    let result =
        document.getElementById(
            "result"
        );


    if (correct === true) {

        playCorrectSound();


        score += 100;

        cluesFound++;

        foundClues[clue] = true;


        updateScore();


        result.innerHTML =
            "🎉 Correct! You found an important clue.";


        markClueAsFound(clue);


        setTimeout(
            function() {

                if (cluesFound === 3) {

                    completeMission1();

                }

                else {

                    returnToClues();

                }

            },
            1200
        );

    }


    else {

        playWrongSound();


        lives--;


        updateLives();


        if (lives > 0) {

            result.innerHTML =
                "❌ Not correct. Try again.";

        }

        else {

            gameOver();

        }

    }

}


/* =========================================================
   🔎 MARCAR PISTA
   ========================================================= */

function markClueAsFound(clue) {

    let button;


    if (clue === "box") {

        button =
            document.getElementById(
                "boxClue"
            );

    }


    else if (clue === "footprints") {

        button =
            document.getElementById(
                "footprintsClue"
            );

    }


    else if (clue === "note") {

        button =
            document.getElementById(
                "noteClue"
            );

    }


    if (!button) {
        return;
    }


    button.innerHTML =
        "✓ CLUE FOUND";


    button.disabled = true;


    button.style.opacity = "0.6";


    button.style.cursor =
        "default";

}


/* =========================================================
   🔎 VOLVER A PISTAS
   ========================================================= */

function returnToClues() {

    document.getElementById(
        "challenge"
    ).style.display = "none";


    document.getElementById(
        "clues"
    ).style.display = "flex";


    document.getElementById(
        "result"
    ).innerHTML = "";

}


/* =========================================================
   🎉 MISIÓN 1 COMPLETA
   ========================================================= */

function completeMission1() {

    document.getElementById(
        "challenge"
    ).style.display = "none";


    document.getElementById(
        "clues"
    ).style.display = "none";


    document.getElementById(
        "missionComplete"
    ).style.display = "block";


    document.getElementById(
        "finalScore"
    ).innerHTML = score;

}


/* =========================================================
   🔎 IR A MISIÓN 2
   ========================================================= */

function goToMission2() {

    document.getElementById(
        "mission1"
    ).style.display = "none";


    document.getElementById(
        "mission2"
    ).style.display = "block";


    updateScore();

    updateLives();

}


/* =========================================================
   🕵️ MISIÓN 2 - INVESTIGAR
   ========================================================= */

function investigateSuspect(suspect) {

    if (lives <= 0) {
        return;
    }


    if (
        investigatedSuspects[suspect] === true
    ) {

        return;

    }


    document.getElementById(
        "suspects"
    ).style.display = "none";


    document.getElementById(
        "suspectChallenge"
    ).style.display = "block";


    document.getElementById(
        "suspectResult"
    ).innerHTML = "";


    let title =
        document.getElementById(
            "suspectTitle"
        );


    let question =
        document.getElementById(
            "suspectQuestion"
        );


    let answers =
        document.getElementById(
            "suspectAnswers"
        );


    if (suspect === "peter") {

        title.innerHTML =
            "🧑 Peter";


        question.innerHTML =
            "Peter has a key to the trophy room. " +
            "He was seen near the room at 5:00 p.m.<br><br>" +
            "What is the best deduction?";


        answers.innerHTML = `

            <button onclick="checkSuspect(true, 'peter')">
                Peter must have taken the trophy.
            </button>

            <button onclick="checkSuspect(false, 'peter')">
                Peter can't have taken the trophy.
            </button>

        `;

    }


    else if (suspect === "teacher") {

        title.innerHTML =
            "👩‍🏫 The Teacher";


        question.innerHTML =
            "The teacher was in a meeting when the trophy disappeared. " +
            "Several teachers saw her there.<br><br>" +
            "What is the best deduction?";


        answers.innerHTML = `

            <button onclick="checkSuspect(false, 'teacher')">
                The teacher must have taken the trophy.
            </button>

            <button onclick="checkSuspect(true, 'teacher')">
                The teacher can't have taken the trophy.
            </button>

        `;

    }


    else if (suspect === "said") {

        title.innerHTML =
            "👤 Said";


        question.innerHTML =
            "Said was seen walking near the trophy room, " +
            "but nobody saw him enter the room.<br><br>" +
            "What is possible?";


        answers.innerHTML = `

            <button onclick="checkSuspect(true, 'said')">
                Said might have taken the trophy.
            </button>

            <button onclick="checkSuspect(false, 'said')">
                Said must have taken the trophy.
            </button>

        `;

    }

}


/* =========================================================
   🕵️ MISIÓN 2 - RESPUESTA
   ========================================================= */

function checkSuspect(correct, suspect) {

    if (lives <= 0) {
        return;
    }


    let result =
        document.getElementById(
            "suspectResult"
        );


    if (correct === true) {

        playCorrectSound();


        score += 100;

        suspectsFound++;


        investigatedSuspects[suspect] =
            true;


        updateScore();


        result.innerHTML =
            "🎉 Correct deduction! You found an important clue.";


        markSuspectAsFound(suspect);


        setTimeout(
            function() {

                if (suspectsFound === 3) {

                    completeMission2();

                }

                else {

                    returnToSuspects();

                }

            },
            1200
        );

    }


    else {

        playWrongSound();


        lives--;


        updateLives();


        if (lives > 0) {

            result.innerHTML =
                "❌ That's not the best deduction. Try again.";

        }

        else {

            gameOver();

        }

    }

}


/* =========================================================
   🕵️ MARCAR SOSPECHOSO
   ========================================================= */

function markSuspectAsFound(suspect) {

    let button;


    if (suspect === "peter") {

        button =
            document.getElementById(
                "peterSuspect"
            );

    }


    else if (suspect === "teacher") {

        button =
            document.getElementById(
                "teacherSuspect"
            );

    }


    else if (suspect === "said") {

        button =
            document.getElementById(
                "saidSuspect"
            );

    }


    if (!button) {
        return;
    }


    button.innerHTML =
        "✓ INVESTIGATED";


    button.disabled = true;


    button.style.opacity = "0.6";


    button.style.cursor =
        "default";

}


/* =========================================================
   🕵️ VOLVER A SOSPECHOSOS
   ========================================================= */

function returnToSuspects() {

    document.getElementById(
        "suspectChallenge"
    ).style.display = "none";


    document.getElementById(
        "suspects"
    ).style.display = "flex";


    document.getElementById(
        "suspectResult"
    ).innerHTML = "";

}


/* =========================================================
   🎉 MISIÓN 2 COMPLETA
   ========================================================= */

function completeMission2() {

    document.getElementById(
        "suspectChallenge"
    ).style.display = "none";


    document.getElementById(
        "suspects"
    ).style.display = "none";


    document.getElementById(
        "mission2Complete"
    ).style.display = "block";


    document.getElementById(
        "mission2FinalScore"
    ).innerHTML = score;

}


/* =========================================================
   🧩 IR A MISIÓN 3
   ========================================================= */

function goToMission3() {

    document.getElementById(
        "mission2"
    ).style.display = "none";


    document.getElementById(
        "mission3"
    ).style.display = "block";


    document.getElementById(
        "score3"
    ).innerHTML = score;


    document.getElementById(
        "lives3"
    ).innerHTML = lives;

}


/* =========================================================
   🧩 MISIÓN 3 - COMENZAR RETO
   ========================================================= */

function startFinalChallenge(challenge) {

    if (lives <= 0) {
        return;
    }


    if (
        completedFinalChallenges[challenge] === true
    ) {

        return;

    }


    document.getElementById(
        "mission3Challenges"
    ).style.display = "none";


    document.getElementById(
        "finalChallenge"
    ).style.display = "block";


    document.getElementById(
        "finalResult"
    ).innerHTML = "";


    let title =
        document.getElementById(
            "finalChallengeTitle"
        );


    let question =
        document.getElementById(
            "finalChallengeQuestion"
        );


    let answers =
        document.getElementById(
            "finalAnswers"
        );


    if (challenge === "note") {

        title.innerHTML =
            "🔐 Unlock the Note";


        question.innerHTML =
            "The detective stopped ___ the note " +
            "when he heard footsteps.<br><br>" +
            "What does the sentence mean?";


        answers.innerHTML = `

            <button onclick="checkFinalAnswer(true, 'note')">
                reading
            </button>

            <button onclick="checkFinalAnswer(false, 'note')">
                to read
            </button>

        `;

    }


    else if (challenge === "camera") {

        title.innerHTML =
            "📹 Check the Camera";


        question.innerHTML =
            "Peter remembered ___ the classroom " +
            "before leaving.<br><br>" +
            "Which option means that Peter did not forget " +
            "to lock the classroom?";


        answers.innerHTML = `

            <button onclick="checkFinalAnswer(true, 'camera')">
                locking
            </button>

            <button onclick="checkFinalAnswer(false, 'camera')">
                to lock
            </button>

        `;

    }


    else if (challenge === "trophy") {

        title.innerHTML =
            "🏆 Find the Trophy";


        question.innerHTML =
            "Said decided ___ the classroom again " +
            "to look for the missing trophy.<br><br>" +
            "Choose the option that completes the sentence correctly.";


        answers.innerHTML = `

            <button onclick="checkFinalAnswer(true, 'trophy')">
                to search
            </button>

            <button onclick="checkFinalAnswer(false, 'trophy')">
                searching
            </button>

        `;

    }

}


/* =========================================================
   🧩 MISIÓN 3 - RESPUESTA
   ========================================================= */

function checkFinalAnswer(correct, challenge) {

    if (lives <= 0) {
        return;
    }


    let result =
        document.getElementById(
            "finalResult"
        );


    if (correct === true) {

        playCorrectSound();


        score += 100;

        finalChallengesCompleted++;


        completedFinalChallenges[challenge] =
            true;


        updateScore();


        document.getElementById(
            "score3"
        ).innerHTML = score;


        if (challenge === "note") {

            result.innerHTML =
                "🎉 Correct! You understood the meaning of the sentence.";

        }


        else if (challenge === "camera") {

            result.innerHTML =
                "🎉 Correct! You discovered an important camera clue.";

        }


        else if (challenge === "trophy") {

            result.innerHTML =
                "🎉 Correct! You found the final clue.";

        }


        setTimeout(
            function() {

                document.getElementById(
                    "finalChallenge"
                ).style.display = "none";


                document.getElementById(
                    "mission3Challenges"
                ).style.display = "flex";


                markFinalChallengeAsComplete(
                    challenge
                );


                if (
                    finalChallengesCompleted === 3
                ) {

                    completeGame();

                }

            },
            1200
        );

    }


    else {

        playWrongSound();


        lives--;


        updateLives();


        document.getElementById(
            "lives3"
        ).innerHTML = lives;


        if (lives > 0) {

            result.innerHTML =
                "❌ Not quite... Think about the meaning of the sentence.";

        }

        else {

            gameOver();

        }

    }

}


/* =========================================================
   🧩 MARCAR RETO FINAL
   ========================================================= */

function markFinalChallengeAsComplete(challenge) {

    let button;


    if (challenge === "note") {

        button =
            document.getElementById(
                "noteChallenge"
            );


        button.innerHTML =
            "✓ NOTE UNLOCKED";

    }


    else if (challenge === "camera") {

        button =
            document.getElementById(
                "cameraChallenge"
            );


        button.innerHTML =
            "✓ CAMERA CHECKED";

    }


    else if (challenge === "trophy") {

        button =
            document.getElementById(
                "trophyChallenge"
            );


        button.innerHTML =
            "✓ TROPHY FOUND";

    }


    if (!button) {
        return;
    }


    button.disabled = true;


    button.style.opacity = "0.6";


    button.style.cursor =
        "default";

}


/* =========================================================
   🏆 JUEGO COMPLETADO
   ========================================================= */

function completeGame() {

    stopDetectiveMusic();


    document.getElementById(
        "mission3Challenges"
    ).style.display = "none";


    document.getElementById(
        "finalChallenge"
    ).style.display = "none";


    document.getElementById(
        "mysterySolved"
    ).style.display = "block";


    document.getElementById(
        "finalGameScore"
    ).innerHTML = score;


    /* 🎉 SONIDO DE CELEBRACIÓN */

    playVictorySound();

}


/* =========================================================
   💔 GAME OVER
   ========================================================= */

function gameOver() {

    stopDetectiveMusic();


    document.getElementById(
        "mission1"
    ).style.display = "none";


    document.getElementById(
        "mission2"
    ).style.display = "none";


    document.getElementById(
        "mission3"
    ).style.display = "none";


    document.getElementById(
        "challenge"
    ).style.display = "none";


    document.getElementById(
        "suspectChallenge"
    ).style.display = "none";


    document.getElementById(
        "finalChallenge"
    ).style.display = "none";


    document.getElementById(
        "clues"
    ).style.display = "none";


    document.getElementById(
        "suspects"
    ).style.display = "none";


    document.getElementById(
        "mission3Challenges"
    ).style.display = "none";


    document.getElementById(
        "missionComplete"
    ).style.display = "none";


    document.getElementById(
        "mission2Complete"
    ).style.display = "none";


    document.getElementById(
        "mysterySolved"
    ).style.display = "none";


    document.getElementById(
        "gameOver"
    ).style.display = "block";


    playGameOverSound();

}


/* =========================================================
   🏠 VOLVER AL INICIO
   ========================================================= */

function goToHome() {

    stopDetectiveMusic();


    resetGame();


    document.getElementById(
        "gameOver"
    ).style.display = "none";


    document.getElementById(
        "mission1"
    ).style.display = "none";


    document.getElementById(
        "mission2"
    ).style.display = "none";


    document.getElementById(
        "mission3"
    ).style.display = "none";


    document.getElementById(
        "startScreen"
    ).style.display = "block";

}


/* =========================================================
   🔄 RESTABLECER BOTONES DE PISTAS
   ========================================================= */

function resetClueButtons() {

    let box =
        document.getElementById(
            "boxClue"
        );


    let footprints =
        document.getElementById(
            "footprintsClue"
        );


    let note =
        document.getElementById(
            "noteClue"
        );


    if (!box || !footprints || !note) {
        return;
    }


    box.innerHTML =
        "📦 Empty Box";


    footprints.innerHTML =
        "👟 Footprints";


    note.innerHTML =
        "📄 Mysterious Note";


    box.disabled = false;

    footprints.disabled = false;

    note.disabled = false;


    box.style.opacity = "1";

    footprints.style.opacity = "1";

    note.style.opacity = "1";


    box.style.cursor = "pointer";

    footprints.style.cursor = "pointer";

    note.style.cursor = "pointer";

}


/* =========================================================
   🔄 RESTABLECER SOSPECHOSOS
   ========================================================= */

function resetSuspectButtons() {

    let peter =
        document.getElementById(
            "peterSuspect"
        );


    let teacher =
        document.getElementById(
            "teacherSuspect"
        );


    let said =
        document.getElementById(
            "saidSuspect"
        );


    if (!peter || !teacher || !said) {
        return;
    }


    peter.innerHTML =
        "🧑 Peter";


    teacher.innerHTML =
        "👩‍🏫 The Teacher";


    said.innerHTML =
        "👤 Said";


    peter.disabled = false;

    teacher.disabled = false;

    said.disabled = false;


    peter.style.opacity = "1";

    teacher.style.opacity = "1";

    said.style.opacity = "1";


    peter.style.cursor = "pointer";

    teacher.style.cursor = "pointer";

    said.style.cursor = "pointer";

}


/* =========================================================
   🔄 RESTABLECER RETOS FINALES
   ========================================================= */

function resetFinalChallengeButtons() {

    let note =
        document.getElementById(
            "noteChallenge"
        );


    let camera =
        document.getElementById(
            "cameraChallenge"
        );


    let trophy =
        document.getElementById(
            "trophyChallenge"
        );


    if (!note || !camera || !trophy) {
        return;
    }


    note.innerHTML =
        "🔐 Unlock the Note";


    camera.innerHTML =
        "📹 Check the Camera";


    trophy.innerHTML =
        "🏆 Find the Trophy";


    note.disabled = false;

    camera.disabled = false;

    trophy.disabled = false;


    note.style.opacity = "1";

    camera.style.opacity = "1";

    trophy.style.opacity = "1";


    note.style.cursor = "pointer";

    camera.style.cursor = "pointer";

    trophy.style.cursor = "pointer";

}


/* =========================================================
   ⭐ ACTUALIZAR PUNTUACIÓN
   ========================================================= */

function updateScore() {

    document.getElementById(
        "score"
    ).innerHTML = score;


    document.getElementById(
        "score2"
    ).innerHTML = score;


    document.getElementById(
        "score3"
    ).innerHTML = score;

}


/* =========================================================
   ❤️ ACTUALIZAR VIDAS
   ========================================================= */

function updateLives() {

    document.getElementById(
        "lives"
    ).innerHTML = lives;


    document.getElementById(
        "lives2"
    ).innerHTML = lives;


    document.getElementById(
        "lives3"
    ).innerHTML = lives;

}
