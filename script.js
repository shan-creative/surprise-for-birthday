// ===== ELEMENTS =====
const mysteryForm  = document.getElementById('mystery-form');
const formPage     = document.getElementById('form-page');
const surprisePage = document.getElementById('surprise-page');

// Inputs
const inpName  = document.getElementById('inp-name');
const inpAge   = document.getElementById('inp-age');
const inpPlace = document.getElementById('inp-place');

// Error spans
const errName  = document.getElementById('err-name');
const errAge   = document.getElementById('err-age');
const errPlace = document.getElementById('err-place');

// Surprise display elements
const showName  = document.getElementById('show-name');
const showAge   = document.getElementById('show-age');
const showPlace = document.getElementById('show-place');
const showMsg   = document.getElementById('show-msg');

// ===== EVENT LISTENER (FORM SUBMIT) =====
mysteryForm.addEventListener('submit', function(e) {
    e.preventDefault(); // Page refresh hone se rokne ke liye
    handleSubmit();
});

// Input focus hone par error hatana
[inpName, inpAge, inpPlace].forEach(input => {
    input.addEventListener('focus', () => {
        input.classList.remove('error');
        // Us input ka specific error hide karna
        const errorId = input.id.replace('inp', 'err');
        const errorEl = document.getElementById(errorId);
        if (errorEl) errorEl.classList.remove('show');
    });
});

// ===== HELPER — Error Function =====
function showError(input, errorEl, message) {
    input.classList.add('error');
    errorEl.innerText = message;
    errorEl.classList.add('show');
    
    // Shake animation reset
    input.style.animation = 'none';
    setTimeout(() => {
        input.style.animation = 'shake 0.3s';
    }, 10);
}

// ===== VALIDATION LOGIC =====
function validate() {
    let valid = true;

    // Reset all errors
    [errName, errAge, errPlace].forEach(e => e.classList.remove('show'));
    [inpName, inpAge, inpPlace].forEach(i => i.classList.remove('error'));

    const name = inpName.value.trim();
    if (name.length < 3) {
        showError(inpName, errName, 'Poora naam toh batao! 😅');
        valid = false;
    }

    const age = parseInt(inpAge.value);
    if (isNaN(age) || age < 1 || age > 100) {
        showError(inpAge, errAge, 'Sahi umar batao! 😂');
        valid = false;
    }

    const place = inpPlace.value.trim();
    if (place.length < 2) {
        showError(inpPlace, errPlace, 'Jagah batao! 📍');
        valid = false;
    }

    return valid;
}

// ===== HANDLE SUBMIT =====
function handleSubmit() {
    if (!validate()) return;

    const userData = {
        name: inpName.value.trim(),
        age: inpAge.value.trim(),
        place: inpPlace.value.trim()
    };

    // --- FORMSPREE SUBMISSION ---
    const formID = "xeervqyy"; // Sirf ID, poora URL nahi

    fetch(`https://formspree.io/f/${formID}`, {
        method: 'POST',
        headers: { 
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        },
        body: JSON.stringify(userData)
    })
    .then(response => {
        if (response.ok) {
            console.log("Formspree: Email sent!");
        }
    })
    .catch(error => console.log("Formspree Error:", error));

    // LocalStorage mein save karna
    localStorage.setItem('birthday-data', JSON.stringify(userData));

    // Surprise reveal karna
    showSurprise(userData);
}

// ===== SHOW SURPRISE & CONFETTI =====
function showSurprise(data) {
    // Content update
    showName.innerText = data.name + '! 🎉';
    showAge.innerText  = data.age + ' Years';
    showPlace.innerText = data.place;

    showMsg.innerHTML = `
        <span class="msg-name">${data.name}</span>, aaj ka din sirf aapka hai! 🌟<br><br>
        <strong style="color:#f0f0f0">${data.place}</strong> me aake aapne duniya ko aur khoobsurat bana diya hai.<br>
        Ye waqt, ye din, ye smile — sab kuch aapke naam! 🎂<br>
        <span style="color: #f5c542">Happy Birthday My Friend 💛</span>
    `;

    // Page Switch
    formPage.style.display = 'none';
    surprisePage.style.display = 'block';
    
    // Animation trigger
    setTimeout(() => {
        surprisePage.classList.add('show');
    }, 10);

    launchConfetti();
}

// ===== CONFETTI ANIMATION =====
function launchConfetti() {
    const colors = ['#f5c542', '#ff6b9d', '#4f8ef7', '#00e5a0', '#ffffff'];
    for (let i = 0; i < 150; i++) {
        const piece = document.createElement('div');
        piece.style.cssText = `
            position: fixed;
            top: -10px;
            left: ${Math.random() * 100}vw;
            width: ${Math.random() * 10 + 5}px;
            height: ${Math.random() * 10 + 5}px;
            background: ${colors[Math.floor(Math.random() * colors.length)]};
            z-index: 1000;
            border-radius: ${Math.random() > 0.5 ? '50%' : '2px'};
            pointer-events: none;
        `;
        document.body.appendChild(piece);
        
        piece.animate([
            { transform: 'translateY(0) rotate(0deg)', opacity: 1 },
            { transform: `translateY(110vh) rotate(${Math.random() * 360}deg)`, opacity: 0 }
        ], { 
            duration: Math.random() * 2000 + 2000, 
            easing: 'linear' 
        });

        setTimeout(() => piece.remove(), 4000);
    }
}