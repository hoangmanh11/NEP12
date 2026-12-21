// =====================================================
// XỬ LÝ LỖI TẢI HÌNH ẢNH TRÊN TRANG CHỦ
// =====================================================

// Lấy tất cả hình ảnh nằm bên trong phần tử có class home-photo
document.querySelectorAll(".home-photo img").forEach(img => {

    // Lắng nghe sự kiện error khi hình ảnh không thể tải
    img.addEventListener("error", () => {

        // Giảm độ trong suốt của hình ảnh xuống 25%
        // Giúp nhận biết hình ảnh đang gặp lỗi tải
        img.style.opacity = ".25";
    });

});