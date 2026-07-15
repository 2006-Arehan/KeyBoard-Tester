const lastKey = document.getElementById("lastKey");
const keyName = document.getElementById("keyName");
const keyCodeName = document.getElementById("keyCodeName");
const keyCodeValue = document.getElementById("keyCodeValue");
const totalPress = document.getElementById("totalPress");

const capsLock = document.getElementById("capsLock");
const shift = document.getElementById("shift");
const ctrl = document.getElementById("ctrl");
const alt = document.getElementById("alt");

const kps = document.getElementById("kps");
const rating = document.getElementById("rating");

const testedCount = document.getElementById("testedCount");
const totalKeys = document.getElementById("totalKeys");
const progressBar = document.getElementById("progressBar");

const testedList = document.getElementById("testedList");
const untestedList = document.getElementById("untestedList");

const keyboardKeys = document.querySelectorAll(".keyboard-key");


const allKeys = Array.from(keyboardKeys)
    .map(key => key.dataset.code)
    .filter(code => code !== undefined);
const uniqueKeys = [...new Set(allKeys)];

totalKeys.innerText = uniqueKeys.length;

let totalKeyPresses = 0;
let keysPerSecond = 0;

const testedKeys = new Set();


updateUntestedKeys();

setInterval(() => {

    kps.innerText = keysPerSecond;

    if (keysPerSecond <= 2) {
        rating.innerText = "Slow Typist";
    }
    else if (keysPerSecond <= 5) {
        rating.innerText = "Average Typist";
    }
    else if (keysPerSecond <= 8) {
        rating.innerText = "Fast Typist";
    }
    else {
        rating.innerText = "Keyboard Warrior 🚀";
    }

    keysPerSecond = 0;

}, 1000);


document.addEventListener("keydown", (e) => {

    totalKeyPresses++;
    keysPerSecond++;

    lastKey.innerText = e.key;
    keyName.innerText = e.key;
    keyCodeName.innerText = e.code;
    keyCodeValue.innerText = e.keyCode;
    totalPress.innerText = totalKeyPresses;


    capsLock.innerText =
        e.getModifierState("CapsLock")
            ? "ON"
            : "OFF";

    shift.innerText =
        e.shiftKey ? "ON" : "OFF";

    ctrl.innerText =
        e.ctrlKey ? "ON" : "OFF";

    alt.innerText =
        e.altKey ? "ON" : "OFF";

    const virtualKey = document.querySelector(
        `[data-code="${e.code}"]`
    );


    if (virtualKey) {

        testedKeys.add(e.code);

        virtualKey.classList.add("active");
        virtualKey.classList.add("working");

        setTimeout(() => {
            virtualKey.classList.remove("active");
        }, 200);


        updateCoverage();
        updateTestedKeys();
        updateUntestedKeys();

    }

});


function updateCoverage() {

    testedCount.innerText = testedKeys.size;

    const percentage =
        (testedKeys.size / uniqueKeys.length) * 100;

    progressBar.style.width =
        percentage + "%";


    if (testedKeys.size === uniqueKeys.length) {

        progressBar.style.background =
            "linear-gradient(90deg, gold, orange)";

        celebrateKeyboard();

    }

}

function updateTestedKeys() {

    testedList.innerHTML = "";

    const sortedTestedKeys =
        [...testedKeys].sort();

    sortedTestedKeys.forEach((key) => {

        const li = document.createElement("li");

        li.innerText = key;

        testedList.appendChild(li);

    });

}


function updateUntestedKeys() {

    untestedList.innerHTML = "";

    const untested = uniqueKeys.filter(

        key => !testedKeys.has(key)

    );

    untested.forEach((key) => {

        const li = document.createElement("li");

        li.innerText = key;

        untestedList.appendChild(li);

    });

}

function celebrateKeyboard() {

    keyboardKeys.forEach((key) => {

        key.classList.add("completed");

    });

    setTimeout(() => {

        alert(
            "🎉 Congratulations!\n\n" +
            "All detectable keyboard keys have been tested successfully."
        );

    }, 300);

}


document.addEventListener("keyup", (e) => {

    shift.innerText =
        e.shiftKey ? "ON" : "OFF";

    ctrl.innerText =
        e.ctrlKey ? "ON" : "OFF";

    alt.innerText =
        e.altKey ? "ON" : "OFF";

    capsLock.innerText =
        e.getModifierState("CapsLock")
            ? "ON"
            : "OFF";

});