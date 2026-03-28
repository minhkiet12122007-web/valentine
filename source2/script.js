/* script.js */
document.addEventListener('DOMContentLoaded', () => {

    // 1. NHẠC & TUYẾT (Giữ nguyên)
    const music = document.getElementById('bg-music');
    if (music) music.play().catch(() => { });

    const snowContainer = document.getElementById('snow-container');
    function createSnow() {
        const snow = document.createElement('div');
        snow.className = `snow ${Math.random() > 0.5 ? 'snow-pink' : 'snow-white'}`;
        snow.style.left = Math.random() * 100 + 'vw';
        snow.style.width = snow.style.height = Math.random() * 5 + 3 + 'px';
        snow.style.animationDuration = Math.random() * 4 + 4 + 's';
        if (snowContainer) snowContainer.appendChild(snow);
        setTimeout(() => snow.remove(), 8000);
    }
    setInterval(createSnow, 150);

    // 2. LOGIC CÀO (Giữ nguyên logic canvas)
    const container = document.getElementById('js-container');
    const overlayImg = document.getElementById('scratch-overlay-photo');
    const overlayText = document.querySelector('.scratch-overlay-text');
    if (!container || !overlayImg) return;

    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    container.appendChild(canvas);

    const img = new Image();
    img.src = overlayImg.src;
    img.onload = () => {
        canvas.width = container.offsetWidth;
        canvas.height = container.offsetHeight;
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    };

    let isRevealed = false, isDrawing = false, scratchCount = 0;
    function reveal() {
        if (isRevealed) return;
        isRevealed = true;
        canvas.classList.add('canvas-hide');
        if (overlayText) overlayText.style.opacity = '0';
        setTimeout(() => canvas.style.display = 'none', 1000);
    }

    function handleScratch(e) {
        if (isRevealed || !isDrawing) return;
        const rect = canvas.getBoundingClientRect();
        const x = (e.clientX || (e.touches && e.touches[0].clientX)) - rect.left;
        const y = (e.clientY || (e.touches && e.touches[0].clientY)) - rect.top;
        ctx.globalCompositeOperation = 'destination-out';
        ctx.beginPath(); ctx.arc(x, y, 35, 0, Math.PI * 2); ctx.fill();
        scratchCount++;
        if (scratchCount >= 100) reveal();
    }

    canvas.addEventListener('mousedown', () => isDrawing = true);
    window.addEventListener('mouseup', () => isDrawing = false);
    canvas.addEventListener('mousemove', handleScratch);
    canvas.addEventListener('touchstart', (e) => { isDrawing = true; handleScratch(e); });
    canvas.addEventListener('touchmove', (e) => { handleScratch(e); e.preventDefault(); }, { passive: false });

    // 3. LOGIC LẬT SÁCH (HỖ TRỢ NHIỀU TRANG)
    const page1 = document.getElementById('page1');
    const page2 = document.getElementById('page2');
    const page3 = document.getElementById('page3');
    const bgPhoto = document.getElementById('background-photo');

    let isTransitioning = false;

    // TỜ 1: Lật 180 độ (Hiện Ảnh 2 và lộ trang 2 dưới đáy)
    // Click vùng PHẢI để Lật mở
    page1.querySelector('.right-zone').addEventListener('click', () => {
        if (!isRevealed || isTransitioning) return;
        isTransitioning = true;
        page1.classList.add('turn');
        setTimeout(() => isTransitioning = false, 1200);
    });
    // Click vùng TRÁI để Lật đóng
    page1.querySelector('.left-zone').addEventListener('click', () => {
        if (!isRevealed || isTransitioning) return;
        isTransitioning = true;
        page1.classList.remove('turn');
        setTimeout(() => isTransitioning = false, 1200);
    });


    // TỜ 2: Gập 90 độ (Lộ Ảnh 4 dưới đáy)
    page2.querySelector('.right-zone').addEventListener('click', () => {
        if (isTransitioning || !page1.classList.contains('turn')) return;
        isTransitioning = true;
        page2.classList.add('turn');
        setTimeout(() => isTransitioning = false, 1200);
    });

    // TỜ 3: Gập 90 độ (Lộ Ảnh 5 dưới đáy)
    page3.querySelector('.right-zone').addEventListener('click', () => {
        if (isTransitioning || !page2.classList.contains('turn')) return;
        isTransitioning = true;
        page3.classList.add('turn');
        setTimeout(() => isTransitioning = false, 1200);
    });


    // CLICK VÀO ẢNH NỀN (ẢNH 5) ĐỂ ĐÓNG TẤT CẢ LẠI
    if (bgPhoto) {
        bgPhoto.addEventListener('click', () => {
            if (isTransitioning) return;
            isTransitioning = true;

            // Đóng lần lượt từ dưới lên trên
            page3.classList.remove('turn');
            setTimeout(() => { page2.classList.remove('turn'); }, 400);
            setTimeout(() => { page1.classList.remove('turn'); isTransitioning = false; }, 800);
        });
    }
});