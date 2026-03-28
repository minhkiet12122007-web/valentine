/* source1/script.js */

document.addEventListener('DOMContentLoaded', () => {

    // 1. TẠO HIỆU ỨNG TUYẾT RƠI (Giữ nguyên logic tạo tuyết của bạn)
    const snowContainer = document.getElementById('snow-container');
    const snowCount = 50; // Số lượng đốm tuyết

    for (let i = 0; i < snowCount; i++) {
        createInitialSnow();
    }

    function createInitialSnow() {
        const snow = document.createElement('div');
        snow.className = 'snow';
        const size = Math.random() * 4 + 2 + 'px';
        snow.style.width = size;
        snow.style.height = size;
        snow.style.left = Math.random() * 100 + 'vw';
        const duration = Math.random() * 5 + 3;
        snow.style.animationDuration = duration + 's';
        snow.style.animationDelay = Math.random() * 5 + 's';

        // Tự động xóa và tạo lại sau khi rơi xong
        setTimeout(() => {
            snow.remove();
            createSingleSnow();
        }, (duration + parseFloat(snow.style.animationDelay)) * 1000);

        snowContainer.appendChild(snow);
    }

    function createSingleSnow() {
        const snow = document.createElement('div');
        snow.className = 'snow';
        const size = Math.random() * 4 + 2 + 'px';
        snow.style.width = size;
        snow.style.height = size;
        snow.style.left = Math.random() * 100 + 'vw';
        const duration = Math.random() * 5 + 3;
        snow.style.animationDuration = duration + 's';
        snow.style.animationDelay = '0s';
        snowContainer.appendChild(snow);
    }


    // 2. XỬ LÝ NHẠC NỀN (Dùng lại ID nút và thẻ audio của bạn)
    const playBtn = document.getElementById('play-music-btn');
    const audio = document.getElementById('background-music');

    if (playBtn && audio) {
        playBtn.addEventListener('click', () => {
            if (audio.paused) {
                audio.play().then(() => {
                    playBtn.innerHTML = '<span class="music-icon">&#9835;</span> Stop Music';
                    playBtn.classList.add('playing'); // Thêm class để đổi màu nút nếu muốn
                }).catch(error => {
                    console.error("Lỗi khi phát nhạc:", error);
                    alert("Trình duyệt chặn nhạc tự phát. Nhấn 'Play Music' để mở nhạc nhé! ❤️");
                });
            } else {
                audio.pause();
                playBtn.innerHTML = '<span class="music-icon">&#9835;</span> Play Music';
                playBtn.classList.remove('playing');
            }
        });
    }

});

// --- 3. LOGIC MẬT KHẨU (Nằm ngoài DOMContentLoaded để các nút HTML gọi được) ---
const CORRECT_PIN = "1234"; // SỬA MẬT MÃ 4 SỐ CỦA BẠN TẠI ĐÂY (VD: "2412")
let currentPIN = "";

// Hàm khi nhấn phím số
function pressKey(num) {
    if (currentPIN.length < 4) {
        currentPIN += num;
        updatePINDisplay();

        // Kiểm tra nếu đã nhập đủ 4 số
        if (currentPIN.length === 4) {
            // Đợi 200ms để chấm tròn kịp hiện lên
            setTimeout(checkPIN, 200);
        }
    }
}

// Hàm khi nhấn phím X
function clearPIN() {
    currentPIN = "";
    updatePINDisplay();
}

// Cập nhật hiển thị chấm tròn
function updatePINDisplay() {
    for (let i = 1; i <= 4; i++) {
        const dot = document.getElementById('dot' + i);
        if (dot) {
            dot.classList.toggle('filled', i <= currentPIN.length);
        }
    }
}

// Kiểm tra mật mã
function checkPIN() {
    const audio = document.getElementById('background-music');
    if (currentPIN === CORRECT_PIN) {
        // MỞ KHÓA THÀNH CÔNG

        // 1. Phát nhạc nếu chưa phát
        if (audio && audio.paused) {
            audio.play().catch(() => console.log("Cần tương tác để phát nhạc"));
        }

        // 2. Hiệu ứng mờ dần màn hình khóa
        const lockScreen = document.getElementById('lock-screen');
        lockScreen.style.opacity = '0';
        lockScreen.style.transition = 'opacity 1s ease';

        // 3. Chuyển sang Source 2
        setTimeout(() => {
            window.location.href = "../source2/index.html";
        }, 1000);

    } else {
        // NHẬP SAI
        // Hiệu ứng rung panel khóa
        const panel = document.querySelector('.lock-panel');
        if (panel) {
            panel.style.animation = 'shake 0.3s';
            setTimeout(() => { panel.style.animation = ''; }, 300);
        }

        alert("Sai mật mã rồi nè, thử lại nhé! ❤️");
        currentPIN = "";
        updatePINDisplay();
    }
}