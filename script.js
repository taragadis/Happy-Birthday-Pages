// =========================
// PASSWORD PERTAMA
// =========================

function checkPassword1(){

    const password =
        document.getElementById("password1").value;

    const error =
        document.getElementById("password-error");

    if(password === "982"){

        document
        .getElementById("password-page")
        .classList.remove("active");

        document
        .getElementById("puzzle-page")
        .classList.add("active");

    }

    else{

        error.innerHTML =
        "Hmmm... coba hitung lagi dengan keahlian Akuntansimu haha 🤭";

    }
}


// =========================
// PUZZLE LOVE
// =========================

const boxes =
document.querySelectorAll(".box");

let firstBox = null;

boxes.forEach(box=>{

    box.addEventListener("click",()=>{

        if(!firstBox){

            firstBox = box;

            box.classList.add("selected");

            return;
        }

        if(firstBox === box){

            firstBox.classList.remove("selected");

            firstBox = null;

            return;
        }

        const temp =
        firstBox.innerHTML;

        firstBox.innerHTML =
        box.innerHTML;

        box.innerHTML =
        temp;

        firstBox.classList.remove("selected");

        firstBox = null;

        checkPuzzle();

    });

});


// =========================
// CEK MENANG
// =========================

function checkPuzzle(){

    const values =
    [...boxes].map(
        box => box.innerHTML
    );

    const win =

    values[0] === "❤️" &&
    values[4] === "❤️" &&
    values[8] === "❤️";

    if(win){

        document
        .getElementById("puzzle-message")
        .innerHTML =
        "Yeayy ❤️ Kamu berhasil!";

        setTimeout(()=>{

            document
            .getElementById("puzzle-page")
            .classList.remove("active");

            document
            .getElementById("birthday-page")
            .classList.add("active");

            startBirthday();

        },1500);

    }

}


// =========================
// HAPPY BIRTHDAY
// =========================

function startBirthday(){

    const jamrud =
    document.getElementById(
        "jamrud-audio"
    );

    jamrud.currentTime = 0;

    jamrud.play();

    setTimeout(()=>{

        jamrud.pause();

        jamrud.currentTime = 0;

        document
        .getElementById("next-btn")
        .style.display = "block";

    },40000);

}


// =========================
// SURAT CINTA
// =========================

function goToLoveLetter(){

    document
    .getElementById("birthday-page")
    .classList.remove("active");

    document
    .getElementById("love-letter-page")
    .classList.add("active");

    startBacksound();

}


// =========================
// BACKSOUND
// =========================

function startBacksound(){

    const music =
    document.getElementById(
        "bg-music"
    );

    music.volume = 0.45;

    music.play();

}


// =========================
// PLACEHOLDER
// NANTI UNTUK
// PASSWORD 10062001
// BAGIAN AYAH
// PASSWORD 20122024
// BAGIAN HUBUNGAN
// PENUTUP
// =========================

function showMellowPopup(){

    alert(
        "Bagian selanjutnya akan kita buat setelah Part 2 ❤️"
    );

}

// =================================
// MELLOW PAGE
// =================================

function showMellowPopup(){

    document
    .getElementById("love-letter-page")
    .classList.remove("active");

    document
    .getElementById("mellow-page")
    .classList.add("active");

}


// =================================
// TIDAK SIAP
// =================================

function notReady(){

    alert(
        "Yahh, tapi kamu harus siap 🤭"
    );

}


// =================================
// SIAP
// =================================

function readyMellow(){

    document
    .getElementById("mellow-page")
    .classList.remove("active");

    document
    .getElementById("password2-page")
    .classList.add("active");

}


// =================================
// PASSWORD 2
// =================================

function checkPassword2(){

    const pass =
    document.getElementById(
        "password2"
    ).value;

    const error =
    document.getElementById(
        "password2-error"
    );

    if(pass === "10062001"){

        document
        .getElementById("password2-page")
        .classList.remove("active");

        document
        .getElementById("father-page")
        .classList.add("active");

    }

    else{

        error.innerHTML =
        "Coba ingat lagi tanggal lahirmu sayang 🤭";

    }

}


// =================================
// NEXT
// =================================

function goToRelationshipPassword(){

    alert(
        "Part 3 akan berisi password 20122024 dan cerita hubungan kalian ❤️"
    );

}

// =================================
// PASSWORD HUBUNGAN
// =================================

function goToRelationshipPassword(){

    document
    .getElementById("father-page")
    .classList.remove("active");

    document
    .getElementById("relationship-password-page")
    .classList.add("active");

}


function checkRelationshipPassword(){

    const pass =
    document.getElementById(
        "relationship-password"
    ).value;

    const error =
    document.getElementById(
        "relationship-error"
    );

    if(pass === "20122024"){

        document
        .getElementById(
            "relationship-password-page"
        )
        .classList.remove("active");

        document
        .getElementById(
            "relationship-intro-page"
        )
        .classList.add("active");

    }

    else{

        error.innerHTML =
        "Hmm... coba pikir lagi tanggal apa yang spesial untuk hidupmu 😝";

    }

}


// =================================
// INTRO
// =================================

function openFirstMeetSection(){

    document
    .getElementById("relationship-intro-page")
    .classList.remove("active");

    document
    .getElementById("first-meet-page")
    .classList.add("active");

}


// =================================
// AWAL KENAL
// =================================

function openSyukurPage(){

    document
    .getElementById("first-meet-page")
    .classList.remove("active");

    document
    .getElementById("syukur-page")
    .classList.add("active");

}


// =================================
// SYUKUR
// =================================

function openHopePage(){

    document
    .getElementById("syukur-page")
    .classList.remove("active");

    document
    .getElementById("hope-page")
    .classList.add("active");

}


// =================================
// PENUTUP
// =================================

function goToEnding(){

    document
    .getElementById("hope-page")
    .classList.remove("active");

    document
    .getElementById("ending-page")
    .classList.add("active");

}

function showFinalMessage(){

    document
    .getElementById("ending-page")
    .classList.remove("active");

    document
    .getElementById("final-message-page")
    .classList.add("active");

}          


