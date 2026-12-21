(() => {
    // =====================================================
    // 1. KHAI BÁO CÁC PHẦN TỬ HTML
    // =====================================================

    // Khu vực hiển thị danh sách câu chuyện
    const list = document.querySelector("#storiesList");

    // Ô nhập từ khóa tìm kiếm
    const search = document.querySelector("#storySearch");


    // =====================================================
    // 2. KHỞI TẠO BỘ LỌC
    // =====================================================

    // Giá trị mặc định là "all", hiển thị tất cả câu chuyện
    let filter = "all";


    // =====================================================
    // 3. HÀM RENDER() - HIỂN THỊ DANH SÁCH CÂU CHUYỆN
    // =====================================================

    function render() {

        // Lấy từ khóa tìm kiếm và chuyển thành chữ thường
        let q = search.value.toLowerCase();


        // -------------------------------------------------
        // LỌC DANH SÁCH CÂU CHUYỆN
        // -------------------------------------------------

        let items = (window.NEP_STORIES || []).filter(s =>

            // Kiểm tra điều kiện lọc theo thời kỳ
            (filter === "all" || s.era === filter)

            // Tìm kiếm theo tiêu đề, nội dung giới thiệu và danh mục
            && (
                `${s.title} ${s.excerpt} ${s.category}`
                    .toLowerCase()
                    .includes(q)
            )
        );


        // -------------------------------------------------
        // HIỂN THỊ DANH SÁCH CÂU CHUYỆN
        // -------------------------------------------------

        // Chuyển từng câu chuyện thành một thẻ HTML
        // Nếu không có kết quả, hiển thị thông báo tương ứng
        list.innerHTML = items.map(s => `
            <article class="card">

                <!-- Hình ảnh đại diện và liên kết chi tiết -->
                <a
                    class="card-image"
                    href="story-detail.html?id=${s.id}"
                >
                    <img
                        src="${s.cover}"
                        alt="${s.title}"
                        loading="lazy"
                    >
                </a>

                <!-- Nội dung thông tin câu chuyện -->
                <div class="story-text">

                    <!-- Danh mục và khu vực -->
                    <span class="category">
                        ${s.category} / ${s.region}
                    </span>

                    <!-- Tiêu đề câu chuyện -->
                    <h3>
                        <a href="story-detail.html?id=${s.id}">
                            ${s.title}
                        </a>
                    </h3>

                    <!-- Đoạn giới thiệu câu chuyện -->
                    <p>${s.excerpt}</p>

                    <!-- Thông tin tác giả và năm xuất bản -->
                    <div class="card-meta">
                        <span>${s.author}</span>
                        <span>${s.year} ↗</span>
                    </div>

                </div>

            </article>
        `).join("") || '<div class="empty-state">Chưa có kết quả.</div>';
    }


    // =====================================================
    // 4. XỬ LÝ CHỨC NĂNG TÌM KIẾM
    // =====================================================

    // Mỗi khi người dùng nhập từ khóa,
    // cập nhật lại danh sách câu chuyện
    search.oninput = render;


    // =====================================================
    // 5. XỬ LÝ CHỨC NĂNG LỌC THEO THỜI KỲ
    // =====================================================

    // Lấy tất cả các nút có thuộc tính data-story-filter
    document.querySelectorAll("[data-story-filter]").forEach(b => {

        // Xử lý khi người dùng nhấn vào một nút lọc
        b.onclick = () => {

            // Cập nhật giá trị bộ lọc theo nút được chọn
            filter = b.dataset.storyFilter;

            // Cập nhật trạng thái active cho các nút
            document.querySelectorAll("[data-story-filter]").forEach(x =>
                x.classList.toggle("active", x === b)
            );

            // Hiển thị lại danh sách sau khi lọc
            render();
        };
    });


    // =====================================================
    // 6. HIỂN THỊ DỮ LIỆU BAN ĐẦU
    // =====================================================

    // Gọi render() khi tải trang để hiển thị câu chuyện
    render();

})();
