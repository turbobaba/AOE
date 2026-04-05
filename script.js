document.addEventListener('DOMContentLoaded', () => {
    const slides = document.querySelectorAll('.slide');
    if (slides.length === 0) return; 

    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const currentNum = document.getElementById('currentNum');
    const body = document.body;
    
    let currentIndex = 0;

    // 1. Kiểm tra tham số URL ?slide=X
    const urlParams = new URLSearchParams(window.location.search);
    const slideParam = urlParams.get('slide');
    if (slideParam !== null) {
        let target = parseInt(slideParam);
        if (target >= 0 && target < slides.length) currentIndex = target;
    }

    // 2. Hàm cập nhật Slide
    function updateGallery() {
        slides.forEach(slide => {
            slide.classList.remove('active');
        });
        
        const activeSlide = slides[currentIndex];
        activeSlide.classList.add('active');
        
        // Đổi màu nền body
        const bgColor = activeSlide.getAttribute('data-bg') || "#ffffff";
        body.style.backgroundColor = bgColor;
        
        // Cập nhật số hiển thị (01/07)
        currentNum.textContent = String(currentIndex + 1).padStart(2, '0');
        
        // Vô hiệu hóa nút khi ở đầu/cuối
        prevBtn.disabled = (currentIndex === 0);
        nextBtn.disabled = (currentIndex === slides.length - 1);
    }

    // 3. Sự kiện nút bấm
    nextBtn.addEventListener('click', () => {
        if (currentIndex < slides.length - 1) {
            currentIndex++;
            updateGallery();
        }
    });

    prevBtn.addEventListener('click', () => {
        if (currentIndex > 0) {
            currentIndex--;
            updateGallery();
        }
    });

    // 4. Phím mũi tên
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' && !nextBtn.disabled) nextBtn.click();
        if (e.key === 'ArrowLeft' && !prevBtn.disabled) prevBtn.click();
    });

    // Khởi tạo lần đầu
    updateGallery();
});