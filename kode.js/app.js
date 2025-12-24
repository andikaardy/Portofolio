/* =========================================
   1. VARIABEL & SETUP
   ========================================= */
const inputField = document.getElementById('usernameInput');
const enterBtn = document.getElementById('enterBtn');
const loginScreen = document.getElementById('login-screen');
const portfolioScreen = document.getElementById('main-portfolio');
const titleWrapper = document.querySelector('.typing-wrapper');

// Hapus kursor judul di halaman login setelah selesai ngetik (3 detik)
setTimeout(() => {
    if(titleWrapper) titleWrapper.classList.add('done');
}, 3000); 

/* =========================================
   2. LOGIKA INPUT NAMA & TOMBOL ENTER
   ========================================= */
if (inputField && enterBtn) {
    // Deteksi saat user mengetik
    inputField.addEventListener('input', function() {
        if (this.value.trim().length > 0) {
            // Munculkan Tombol
            enterBtn.classList.remove('hidden-btn');
            enterBtn.classList.add('show-btn');
            
            // Nyalakan Garis Bawah
            const underline = document.querySelector('.underline');
            if(underline) {
                underline.style.transform = 'scaleX(1)';
                underline.style.background = '#fff';
            }
        } else {
            // Sembunyikan Tombol
            enterBtn.classList.remove('show-btn');
            enterBtn.classList.add('hidden-btn');
            
            // Matikan Garis Bawah
            const underline = document.querySelector('.underline');
            if(underline) underline.style = ''; 
        }
    });

    // Event Klik Tombol Enter
    enterBtn.addEventListener('click', enterSystem);
    
    // Event Tombol Keyboard Enter
    inputField.addEventListener('keypress', function(e) {
        if (e.key === 'Enter' && this.value.trim().length > 0) {
            enterSystem();
        }
    });
}

/* =========================================
   3. LOGIKA PINDAH HALAMAN (ENTER SYSTEM)
   ========================================= */
function enterSystem() {
    let name = inputField.value || "Guest";
    
    // Simpan nama (Opsional)
    localStorage.setItem('visitorName', name);

    // Animasi Keluar Login Screen
    loginScreen.style.transition = "opacity 0.8s ease, transform 0.8s ease";
    loginScreen.style.opacity = "0";
    loginScreen.style.transform = "scale(1.1)";

    // Tunggu animasi selesai (0.8 detik), baru pindah
    setTimeout(() => {
        loginScreen.style.display = "none";
        portfolioScreen.style.display = "block";
        
        // Animasi Masuk Home
        setTimeout(() => {
            portfolioScreen.style.opacity = "1";
            
            // [PENTING] JALANKAN ANIMASI TEKS HOME DI SINI
            startHomeAnimations(name);
            
        }, 50);
    }, 800);
}

/* =========================================
   4. LOGIKA ANIMASI KETIK DI HOME
   ========================================= */
function typeWriter(elementId, text, speed, callback) {
    const element = document.getElementById(elementId);
    if (!element) return;
    
    let i = 0;
    element.innerHTML = ""; 
    
    // Bikin Kursor
    const cursor = document.createElement('span');
    cursor.className = 'cursor-blink';
    element.appendChild(cursor);

    function type() {
        if (i < text.length) {
            cursor.before(text.charAt(i));
            i++;
            setTimeout(type, speed);
        } else {
            cursor.remove(); 
            if (callback) callback();
        }
    }
    type();
}

function startHomeAnimations(userName) {
    // Baris 1: Hello [Nama]
    typeWriter("line1", `Hello, ${userName}.`, 50, () => {
        
        // Baris 2: Welcome (Manual Logic biar kursor menetap)
        const line2 = document.getElementById("line2");
        const text2 = "Welcome to my portfolio space..";
        
        if(line2) {
            let i = 0;
            line2.innerHTML = ""; // Bersihkan dulu
            
            function typeFinal() {
                if (i < text2.length) {
                    line2.innerHTML += text2.charAt(i);
                    i++;
                    setTimeout(typeFinal, 40);
                } else {
                    // Kursor abadi di akhir
                    line2.innerHTML += '<span class="cursor-blink">|</span>';
                }
            }
            typeFinal();
        }
    });
}
