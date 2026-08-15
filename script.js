/* ========================= */
/* GAME VARIABLES */
/* ========================= */

let score = 0;
let lives = 3;


/* ========================= */
/* MISSION 1 VARIABLES */
/* ========================= */

let cluesFound = 0;

let foundClues = {
    box: false,
    footprints: false,
    note: false
};


/* ========================= */
/* MISSION 2 VARIABLES */
/* ========================= */

let suspectsFound = 0;

let investigatedSuspects = {
    peter: false,
    teacher: false,
    said: false
};


/* ========================= */
/* MISSION 3 VARIABLES */
/* ========================= */

let finalChallengesCompleted = 0;

let completedFinalChallenges = {
    note: false,
    camera: false,
    trophy: false
};


/* ========================= */
/* START GAME */
/* ========================= */

function startGame() {

    resetGame();

    document.getElementById("startScreen").style.display = "none";
    document.getElementById("mission1").style.display = "block";
    document.getElementById("mission2").style.display = "none";
    document.getElementById("mission3").style.display = "none";
    document.getElementById("gameOver").style.display = "none";
}


/* ========================= */
/* RESET GAME */
/* ========================= */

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


    document.getElementById("score").innerHTML = "0";
    document.getElementById("lives").innerHTML = "3";

    document.getElementById("score2").innerHTML = "0";
    document.getElementById("lives2").innerHTML = "3";

    document.getElementById("score3").innerHTML = "0";
    document.getElementById("lives3").innerHTML = "3";


    document.getElementById("clues").style.display = "flex";
    document.getElementById("challenge").style.display = "none";
    document.getElementById("missionComplete").style.display = "none";


    document.getElementById("suspects").style.display = "flex";
    document.getElementById("suspectChallenge").style.display = "none";
    document.getElementById("mission2Complete").style.display = "none";


    document.getElementById("mission3Challenges").style.display = "flex";
    document.getElementById("finalChallenge").style.display = "none";
    document.getElementById("mysterySolved").style.display = "none";


    document.getElementById("gameOver").style.display = "none";


    document.getElementById("result").innerHTML = "";
    document.getElementById("suspectResult").innerHTML = "";
    document.getElementById("finalResult").innerHTML = "";


    resetClueButtons();
    resetSuspectButtons();
    resetFinalChallengeButtons();
}


/* ========================= */
/* MISSION 1 - FIND CLUE */
/* ========================= */

function findClue(clue) {

    if (lives <= 0) {
        return;
    }

    if (foundClues[clue] === true) {
        return;
    }

    document.getElementById("clues").style.display = "none";
    document.getElementById("challenge").style.display = "block";
    document.getElementById("result").innerHTML = "";


    let title =
        document.getElementById("challengeTitle");

    let question =
        document.getElementById("challengeQuestion");

    let answers =
        document.getElementById("answers");


    if (clue === "box") {

        title.innerHTML = "📦 Empty Box";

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

        title.innerHTML = "👟 Footprints";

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

        title.innerHTML = "📄 Mysterious Note";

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


/* ========================= */
/* MISSION 1 - CHECK ANSWER */
/* ========================= */

function checkAnswer(correct, clue) {

    if (lives <= 0) {
        return;
    }

    let result =
        document.getElementById("result");


    if (correct === true) {

        score += 100;
        cluesFound++;

        foundClues[clue] = true;

        updateScore();

        result.innerHTML =
            "🎉 Correct! You found an important clue.";

        markClueAsFound(clue);


        setTimeout(function() {

            if (cluesFound === 3) {
                completeMission1();
            }
            else {
                returnToClues();
            }

        }, 1200);

    }


    else {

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


/* ========================= */
/* MARK CLUE AS FOUND */
/* ========================= */

function markClueAsFound(clue) {

    let button;


    if (clue === "box") {
        button = document.getElementById("boxClue");
    }

    else if (clue === "footprints") {
        button = document.getElementById("footprintsClue");
    }

    else if (clue === "note") {
        button = document.getElementById("noteClue");
    }


    button.innerHTML = "✓ CLUE FOUND";
    button.disabled = true;
    button.style.opacity = "0.6";
    button.style.cursor = "default";
}


/* ========================= */
/* RETURN TO CLUES */
/* ========================= */

function returnToClues() {

    document.getElementById("challenge").style.display = "none";

    document.getElementById("clues").style.display = "flex";

    document.getElementById("result").innerHTML = "";
}


/* ========================= */
/* MISSION 1 COMPLETE */
/* ========================= */

function completeMission1() {

    document.getElementById("challenge").style.display = "none";

    document.getElementById("clues").style.display = "none";

    document.getElementById("missionComplete").style.display = "block";

    document.getElementById("finalScore").innerHTML = score;
}


/* ========================= */
/* GO TO MISSION 2 */
/* ========================= */

function goToMission2() {

    document.getElementById("mission1").style.display = "none";

    document.getElementById("mission2").style.display = "block";

    updateScore();
    updateLives();
}


/* ========================= */
/* MISSION 2 - INVESTIGATE */
/* ========================= */

function investigateSuspect(suspect) {

    if (lives <= 0) {
        return;
    }

    if (investigatedSuspects[suspect] === true) {
        return;
    }


    document.getElementById("suspects").style.display = "none";

    document.getElementById("suspectChallenge").style.display = "block";

    document.getElementById("suspectResult").innerHTML = "";


    let title =
        document.getElementById("suspectTitle");

    let question =
        document.getElementById("suspectQuestion");

    let answers =
        document.getElementById("suspectAnswers");


    if (suspect === "peter") {

        title.innerHTML = "🧑 Peter";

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

        title.innerHTML = "👩‍🏫 The Teacher";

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

        title.innerHTML = "👤 Said";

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


/* ========================= */
/* MISSION 2 - CHECK ANSWER */
/* ========================= */

function checkSuspect(correct, suspect) {

    if (lives <= 0) {
        return;
    }


    let result =
        document.getElementById("suspectResult");


    if (correct === true) {

        score += 100;

        suspectsFound++;

        investigatedSuspects[suspect] = true;

        updateScore();

        result.innerHTML =
            "🎉 Correct deduction! You found an important clue.";

        markSuspectAsFound(suspect);


        setTimeout(function() {

            if (suspectsFound === 3) {
                completeMission2();
            }
            else {
                returnToSuspects();
            }

        }, 1200);

    }


    else {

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


/* ========================= */
/* MARK SUSPECT */
/* ========================= */

function markSuspectAsFound(suspect) {

    let button;


    if (suspect === "peter") {
        button = document.getElementById("peterSuspect");
    }

    else if (suspect === "teacher") {
        button = document.getElementById("teacherSuspect");
    }

    else if (suspect === "said") {
        button = document.getElementById("saidSuspect");
    }


    button.innerHTML = "✓ INVESTIGATED";

    button.disabled = true;

    button.style.opacity = "0.6";

    button.style.cursor = "default";
}


/* ========================= */
/* RETURN TO SUSPECTS */
/* ========================= */

function returnToSuspects() {

    document.getElementById("suspectChallenge").style.display = "none";

    document.getElementById("suspects").style.display = "flex";

    document.getElementById("suspectResult").innerHTML = "";
}


/* ========================= */
/* MISSION 2 COMPLETE */
/* ========================= */

function completeMission2() {

    document.getElementById("suspectChallenge").style.display = "none";

    document.getElementById("suspects").style.display = "none";

    document.getElementById("mission2Complete").style.display = "block";

    document.getElementById("mission2FinalScore").innerHTML = score;
}


/* ========================= */
/* GO TO MISSION 3 */
/* ========================= */

function goToMission3() {

    document.getElementById("mission2").style.display = "none";

    document.getElementById("mission3").style.display = "block";

    document.getElementById("score3").innerHTML = score;

    document.getElementById("lives3").innerHTML = lives;
}


/* ========================= */
/* MISSION 3 - START CHALLENGE */
/* ========================= */

function startFinalChallenge(challenge) {

    if (lives <= 0) {
        return;
    }

    if (completedFinalChallenges[challenge] === true) {
        return;
    }


    document.getElementById("mission3Challenges").style.display = "none";

    document.getElementById("finalChallenge").style.display = "block";

    document.getElementById("finalResult").innerHTML = "";


    let title =
        document.getElementById("finalChallengeTitle");

    let question =
        document.getElementById("finalChallengeQuestion");

    let answers =
        document.getElementById("finalAnswers");


    /* ========================= */
    /* UNLOCK THE NOTE */
    /* ========================= */

    if (challenge === "note") {

        title.innerHTML = "🔐 Unlock the Note";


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


    /* ========================= */
    /* CHECK THE CAMERA */
    /* ========================= */

    else if (challenge === "camera") {

        title.innerHTML = "📹 Check the Camera";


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


    /* ========================= */
    /* FIND THE TROPHY */
    /* ========================= */

    else if (challenge === "trophy") {

        title.innerHTML = "🏆 Find the Trophy";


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


/* ========================= */
/* MISSION 3 - CHECK ANSWER */
/* ========================= */

function checkFinalAnswer(correct, challenge) {

    if (lives <= 0) {
        return;
    }


    let result =
        document.getElementById("finalResult");


    if (correct === true) {

        score += 100;

        finalChallengesCompleted++;

        completedFinalChallenges[challenge] = true;


        updateScore();

        document.getElementById("score3").innerHTML = score;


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


        setTimeout(function() {

            document.getElementById("finalChallenge").style.display = "none";

            document.getElementById("mission3Challenges").style.display = "flex";


            markFinalChallengeAsComplete(challenge);


            if (finalChallengesCompleted === 3) {

                completeGame();

            }

        }, 1200);

    }


    else {

        lives--;

        updateLives();

        document.getElementById("lives3").innerHTML = lives;


        if (lives > 0) {

            result.innerHTML =
                "❌ Not quite... Think about the meaning of the sentence.";

        }

        else {

            gameOver();

        }

    }
}


/* ========================= */
/* MARK FINAL CHALLENGE */
/* ========================= */

function markFinalChallengeAsComplete(challenge) {

    let button;


    if (challenge === "note") {

        button =
            document.getElementById("noteChallenge");

        button.innerHTML =
            "✓ NOTE UNLOCKED";

    }


    else if (challenge === "camera") {

        button =
            document.getElementById("cameraChallenge");

        button.innerHTML =
            "✓ CAMERA CHECKED";

    }


    else if (challenge === "trophy") {

        button =
            document.getElementById("trophyChallenge");

        button.innerHTML =
            "✓ TROPHY FOUND";

    }


    button.disabled = true;

    button.style.opacity = "0.6";

    button.style.cursor = "default";
}


/* ========================= */
/* MISSION 3 COMPLETE */
/* ========================= */

function completeGame() {

    document.getElementById("mission3Challenges").style.display = "none";

    document.getElementById("finalChallenge").style.display = "none";

    document.getElementById("mysterySolved").style.display = "block";


    document.getElementById("finalGameScore").innerHTML = score;
}


/* ========================= */
/* GAME OVER */
/* ========================= */

function gameOver() {

    document.getElementById("mission1").style.display = "none";

    document.getElementById("mission2").style.display = "none";

    document.getElementById("mission3").style.display = "none";


    document.getElementById("challenge").style.display = "none";

    document.getElementById("suspectChallenge").style.display = "none";

    document.getElementById("finalChallenge").style.display = "none";


    document.getElementById("clues").style.display = "none";

    document.getElementById("suspects").style.display = "none";

    document.getElementById("mission3Challenges").style.display = "none";


    document.getElementById("missionComplete").style.display = "none";

    document.getElementById("mission2Complete").style.display = "none";

    document.getElementById("mysterySolved").style.display = "none";


    document.getElementById("gameOver").style.display = "block";
}


/* ========================= */
/* BACK TO HOME */
/* ========================= */

function goToHome() {

    resetGame();


    document.getElementById("gameOver").style.display = "none";

    document.getElementById("mission1").style.display = "none";

    document.getElementById("mission2").style.display = "none";

    document.getElementById("mission3").style.display = "none";

    document.getElementById("startScreen").style.display = "block";
}


/* ========================= */
/* RESET CLUE BUTTONS */
/* ========================= */

function resetClueButtons() {

    let box =
        document.getElementById("boxClue");

    let footprints =
        document.getElementById("footprintsClue");

    let note =
        document.getElementById("noteClue");


    box.innerHTML = "📦 Empty Box";

    footprints.innerHTML = "👟 Footprints";

    note.innerHTML = "📄 Mysterious Note";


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


/* ========================= */
/* RESET SUSPECT BUTTONS */
/* ========================= */

function resetSuspectButtons() {

    let peter =
        document.getElementById("peterSuspect");

    let teacher =
        document.getElementById("teacherSuspect");

    let said =
        document.getElementById("saidSuspect");


    peter.innerHTML = "🧑 Peter";

    teacher.innerHTML = "👩‍🏫 The Teacher";

    said.innerHTML = "👤 Said";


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


/* ========================= */
/* RESET MISSION 3 BUTTONS */
/* ========================= */

function resetFinalChallengeButtons() {

    let note =
        document.getElementById("noteChallenge");

    let camera =
        document.getElementById("cameraChallenge");

    let trophy =
        document.getElementById("trophyChallenge");


    note.innerHTML = "🔐 Unlock the Note";

    camera.innerHTML = "📹 Check the Camera";

    trophy.innerHTML = "🏆 Find the Trophy";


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


/* ========================= */
/* UPDATE SCORE */
/* ========================= */

function updateScore() {

    document.getElementById("score").innerHTML = score;

    document.getElementById("score2").innerHTML = score;

    document.getElementById("score3").innerHTML = score;
}


/* ========================= */
/* UPDATE LIVES */
/* ========================= */

function updateLives() {

    document.getElementById("lives").innerHTML = lives;

    document.getElementById("lives2").innerHTML = lives;

    document.getElementById("lives3").innerHTML = lives;
}