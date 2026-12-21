(() => {
    // =====================================================
    // 1. LẤY ID VÀ TÌM KIẾM CÂU CHUYỆN
    // =====================================================

    // Lấy ID câu chuyện từ URL
    // Nếu không có ID, mặc định sử dụng câu chuyện s01
    const id = new URLSearchParams(location.search).get("id") || "s01";

    // Tìm câu chuyện tương ứng trong danh sách NEP_STORIES
    const s = (window.NEP_STORIES || []).find(x => x.id === id);


    // =====================================================
    // 2. HIỂN THỊ NỘI DUNG CHI TIẾT CÂU CHUYỆN
    // =====================================================

    // Kiểm tra xem câu chuyện có tồn tại hay không
    if (s) {

        // Cập nhật tiêu đề tab trình duyệt
        document.title = s.title + " | NẾP";

        // Hiển thị tiêu đề câu chuyện
        document.querySelector(".article-head h1").textContent =
            s.title.toUpperCase() + ".";

        // Hiển thị thông tin phân loại, năm và thời gian đọc
        document.querySelector(".article-meta").innerHTML = `
            <span>${s.category.toUpperCase()}</span>
            <span>${s.year}</span>
            <span>5 PHÚT ĐỌC</span>
        `;

        // Cập nhật ảnh bìa câu chuyện
        document.querySelector(".article-cover img").src = s.cover;

        // Hiển thị đoạn giới thiệu ngắn
        document.querySelector(".article-body .lead").textContent = s.excerpt;

        // Gắn ID câu chuyện vào nút yêu thích
        document.querySelector("#detailFavorite").dataset.favorite = id;
    }


    // =====================================================
    // 3. CHỨC NĂNG LƯU VÀ BỎ LƯU CÂU CHUYỆN
    // =====================================================

    // Lấy nút yêu thích
    const fav = document.querySelector("#detailFavorite");

    // Kiểm tra trạng thái lưu hiện tại
    // Nếu đã lưu: hiển thị "ĐÃ LƯU"
    // Nếu chưa lưu: hiển thị "LƯU LẠI"
    fav.textContent = NEP.savedIds().includes(fav.dataset.favorite)
        ? "♥ ĐÃ LƯU"
        : "♡ LƯU LẠI";

    // Xử lý khi người dùng nhấn nút yêu thích
    fav.onclick = () => {

        // Thay đổi trạng thái yêu thích
        let y = NEP.toggleFavorite(fav.dataset.favorite);

        // Cập nhật nội dung nút theo trạng thái mới
        fav.textContent = y ? "♥ ĐÃ LƯU" : "♡ LƯU LẠI";

        // Hiển thị thông báo tương ứng
        NEP.toast(y ? "Đã lưu câu chuyện" : "Đã bỏ lưu");
    };


    // =====================================================
    // 4. CHỨC NĂNG CHIA SẺ CÂU CHUYỆN
    // =====================================================

    // Xử lý khi người dùng nhấn nút chia sẻ
    document.querySelector("#shareStory").onclick = async () => {

        try {
            // Sao chép đường dẫn hiện tại vào bộ nhớ tạm
            await navigator.clipboard.writeText(location.href);

            // Thông báo sao chép thành công
            NEP.toast("Đã sao chép liên kết");

        } catch {
            // Thông báo nếu trình duyệt không hỗ trợ sao chép
            NEP.toast("Hãy sao chép địa chỉ trang");
        }
    };


    // =====================================================
    // 5. KHỞI TẠO KHÓA LƯU TRỮ BÌNH LUẬN
    // =====================================================

    // Mỗi câu chuyện có một khóa lưu bình luận riêng
    const key = "nep-comments-" + id;


    // =====================================================
    // 6. HÀM ESC() - BẢO VỆ NỘI DUNG HIỂN THỊ
    // =====================================================

    // Chuyển đổi các ký tự HTML đặc biệt thành dạng an toàn
    // Giúp hạn chế việc chèn mã HTML không mong muốn
    function esc(x) {
        return x.replace(/[&<>"']/g, c => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        }[c]));
    }


    // =====================================================
    // 7. HÀM RENDER() - HIỂN THỊ DANH SÁCH BÌNH LUẬN
    // =====================================================

    function render() {

        // Lấy danh sách bình luận từ localStorage
        let a = NEP.get(key, []);

        // Chuyển danh sách bình luận thành các phần tử HTML
        document.querySelector("#commentList").innerHTML =
            a.map(c => `
                <div class="comment">
                    <strong>${esc(c.name)}</strong>
                    <p>${esc(c.text)}</p>
                    <small>${c.date}</small>
                </div>
            `).join("") || "<p>Chưa có bình luận.</p>";
    }


    // =====================================================
    // 8. XỬ LÝ FORM GỬI BÌNH LUẬN
    // =====================================================

    document.querySelector("#commentForm").onsubmit = e => {

        // Ngăn trang web tải lại khi gửi bình luận
        e.preventDefault();

        // Lấy danh sách bình luận hiện có
        let a = NEP.get(key, []);

        // Thêm bình luận mới vào đầu danh sách
        a.unshift({
            // Tên người bình luận
            name: document.querySelector("#commentName").value.trim(),

            // Nội dung bình luận
            text: document.querySelector("#commentText").value.trim(),

            // Ngày gửi bình luận theo định dạng Việt Nam
            date: new Date().toLocaleDateString("vi-VN")
        });

        // Lưu danh sách bình luận mới vào localStorage
        NEP.set(key, a);

        // Xóa dữ liệu vừa nhập trong form
        e.target.reset();

        // Cập nhật lại danh sách bình luận trên giao diện
        render();

        // Hiển thị thông báo thành công
        NEP.toast("Đã thêm bình luận");
    };


    // =====================================================
    // 9. HIỂN THỊ BÌNH LUẬN KHI TẢI TRANG
    // =====================================================

    // Gọi render() để hiển thị các bình luận đã lưu
    render();

})();