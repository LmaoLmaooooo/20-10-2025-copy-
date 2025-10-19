const openImageButton = document.getElementById('openVideoButton');
const imageModal = document.getElementById('imageModal');
const overlay = document.getElementById('overlay');

openImageButton.addEventListener('click', function() {
    // Hiển thị ảnh và overlay
    imageModal.style.display = 'block';
    overlay.style.display = 'block';
});

// Đóng ảnh khi nhấp vào overlay
overlay.addEventListener('click', function() {
    imageModal.style.display = 'none';
    overlay.style.display = 'none';
});
