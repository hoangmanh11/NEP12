(() => {

    /* =====================================================
       1. KHAI BÁO VÀ LẤY CÁC PHẦN TỬ HTML
       ===================================================== */

    // Khu vực hiển thị danh sách câu chuyện đã lưu
    const grid = document.querySelector("#collectionGrid");

    // Khu vực thông báo khi chưa có câu chuyện nào
    const empty = document.querySelector("#collectionEmpty");

    // Phần tử hiển thị tổng số câu chuyện đã lưu
    const count = document.querySelector("#savedCount");


    /* =====================================================
       2. HÀM RENDER - HIỂN THỊ BỘ SƯU TẬP
       ===================================================== */

    function render() {

        /* =================================================
           2.1. LẤY DANH SÁCH CÂU CHUYỆN ĐÃ YÊU THÍCH
           ================================================= */

        // Lấy danh sách ID câu chuyện từ localStorage
        let ids = NEP.savedIds();

        // Lọc dữ liệu câu chuyện theo danh sách ID đã lưu
        let items = (window.NEP_STORIES || []).filter(s =>
            ids.includes(s.id)
        );


        /* =================================================
           2.2. CẬP NHẬT SỐ LƯỢNG BỘ SƯU TẬP
           ================================================= */

        // Hiển thị số lượng với tối thiểu hai chữ số
        count.textContent = String(items.length).padStart(2, "0");


        /* =================================================
           2.3. XỬ LÝ TRẠNG THÁI DANH SÁCH RỖNG
           ================================================= */

        // Ẩn thông báo khi đã có dữ liệu
        // Hiển thị thông báo khi danh sách không có dữ liệu
        empty.hidden = items.length > 0;


        /* =================================================
           2.4. TẠO DANH SÁCH CÂU CHUYỆN
           ================================================= */

        // Tạo HTML cho từng câu chuyện đã lưu
        grid.innerHTML = items.map(s => `

            <article class="card">

                <a href="story-detail.html?id=${s.id}">

                    <!-- Hình ảnh câu chuyện -->

                    <div class="card-image">

                        <img
                            src="${s.cover}"
                            alt="${s.title}"
                        >

                    </div>


                    <!-- Danh mục câu chuyện -->

                    <span class="category">
                        ${s.category}
                    </span>


                    <!-- Tiêu đề câu chuyện -->

                    <h3>
                        ${s.title}
                    </h3>


                    <!-- Nội dung giới thiệu -->

                    <p>
                        ${s.excerpt}
                    </p>

                </a>


                <!-- Nút bỏ lưu câu chuyện -->

                <button class="chip" data-remove="${s.id}">
                    BỎ LƯU −
                </button>

            </article>

        `).join("");


        /* =================================================
           2.5. XỬ LÝ SỰ KIỆN BỎ LƯU
           ================================================= */

        // Lấy tất cả nút có thuộc tính data-remove
        grid.querySelectorAll("[data-remove]").forEach(b => {

            b.onclick = () => {

                // Xóa câu chuyện khỏi danh sách yêu thích
                NEP.toggleFavorite(b.dataset.remove);

                // Cập nhật lại giao diện bộ sưu tập
                render();

                // Hiển thị thông báo
                NEP.toast("Đã bỏ khỏi bộ sưu tập");
            };

        });

    }


    /* =====================================================
       3. KHỞI TẠO TRANG BỘ SƯU TẬP
       ===================================================== */

    // Hiển thị danh sách câu chuyện ngay khi tải trang
    render();

})();
