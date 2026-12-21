(() => {
    // =====================================================
    // XỬ LÝ FORM ĐÓNG GÓP BÀI VIẾT
    // =====================================================

    // Lắng nghe sự kiện gửi form đóng góp
    document.querySelector("#contributeForm").onsubmit = e => {

        // Ngăn trình duyệt tải lại trang khi gửi form
        e.preventDefault();

        // -------------------------------------------------
        // 1. THU THẬP DỮ LIỆU TỪ FORM
        // -------------------------------------------------

        let x = {
            // Tạo ID duy nhất dựa trên thời gian hiện tại
            id: "sub-" + Date.now(),

            // Thông tin người đóng góp
            name: document.querySelector("#contributor").value.trim(),
            email: document.querySelector("#contributorEmail").value.trim(),

            // Thông tin bài viết
            title: document.querySelector("#storyTitle").value.trim(),
            category: document.querySelector("#storyCategory").value,
            region: document.querySelector("#storyRegion").value,
            image: document.querySelector("#storyImage").value.trim(),
            body: document.querySelector("#storyBody").value.trim(),

            // Trạng thái mặc định của bài viết
            status: "Chờ duyệt",

            // Lưu thời điểm gửi bài theo định dạng ISO
            createdAt: new Date().toISOString()
        };

        // -------------------------------------------------
        // 2. LẤY DANH SÁCH BÀI VIẾT ĐÃ ĐÓNG GÓP
        // -------------------------------------------------

        // Lấy dữ liệu từ localStorage thông qua NEP.get()
        // Nếu chưa có dữ liệu, khởi tạo một mảng rỗng
        let a = NEP.get("nep-submissions", []);

        // -------------------------------------------------
        // 3. LƯU BÀI VIẾT MỚI
        // -------------------------------------------------

        // Thêm bài viết mới vào đầu danh sách
        a.unshift(x);

        // Cập nhật danh sách bài viết trong localStorage
        NEP.set("nep-submissions", a);

        // -------------------------------------------------
        // 4. LÀM MỚI FORM VÀ HIỂN THỊ THÔNG BÁO
        // -------------------------------------------------

        // Xóa dữ liệu người dùng vừa nhập trong form
        e.target.reset();

        // Hiển thị thông báo gửi bài thành công
        document.querySelector("#contributeMessage").textContent =
            "Đã lưu đóng góp trên trình duyệt. Trạng thái hiện tại: Chờ duyệt.";

        // Hiển thị thông báo cảm ơn
        NEP.toast("Cảm ơn bạn đã đóng góp!");
    };
})();
