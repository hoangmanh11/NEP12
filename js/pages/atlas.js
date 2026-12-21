(() => {

    /* =====================================================
       1. DỮ LIỆU MÔ TẢ CÁC VÙNG MIỀN
       ===================================================== */

    // Nội dung giới thiệu văn hóa của từng khu vực
    const d = {

        "Miền Bắc":
            "Nơi những lớp trầm tích lịch sử, làng nghề và nhịp sống đô thị cùng tồn tại.",

        "Miền Trung":
            "Dải đất của di sản, kiến trúc, ký ức biển và những sắc thái văn hóa giao thoa.",

        "Miền Nam":
            "Không gian của sự cởi mở, chuyển động, giao thương và sáng tạo."

    };


    /* =====================================================
       2. HÀM CHOOSE - LỰA CHỌN VÙNG MIỀN
       ===================================================== */

    function choose(r) {

        // Cập nhật tiêu đề khu vực được chọn
        document.querySelector("#regionTitle").textContent =
            r.toUpperCase() + ".";

        // Cập nhật nội dung mô tả vùng miền
        document.querySelector("#regionDescription").textContent =
            d[r];

        // Cập nhật trạng thái active cho các nút vùng miền
        document.querySelectorAll("[data-region]").forEach(b => {

            b.classList.toggle(
                "active",
                b.dataset.region === r
            );

        });

        // Cập nhật liên kết chuyển đến trang khám phá
        // và truyền vùng miền qua tham số URL
        document.querySelector("#regionExplore").href =
            "explore.html?region=" + encodeURIComponent(r);
    }


    /* =====================================================
       3. XỬ LÝ SỰ KIỆN CHỌN VÙNG MIỀN
       ===================================================== */

    // Lấy tất cả phần tử có thuộc tính data-region
    document.querySelectorAll("[data-region]").forEach(b => {

        // Khi nhấn nút, hiển thị thông tin vùng miền tương ứng
        b.onclick = () => choose(b.dataset.region);

    });


    /* =====================================================
       4. KHỞI TẠO BẢN ĐỒ
       ===================================================== */

    // Mặc định hiển thị thông tin miền Bắc
    choose("Miền Bắc");

})();
