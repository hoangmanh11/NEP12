(() => {
    // =====================================================
    // 1. KHAI BÁO CÁC PHẦN TỬ HTML
    // =====================================================

    // Khu vực hiển thị danh sách câu chuyện
    const grid = document.querySelector("#exploreGrid");

    // Ô nhập từ khóa tìm kiếm
    const search = document.querySelector("#exploreSearch");

    // Khu vực hiển thị số lượng kết quả
    const count = document.querySelector("#resultsCount");

    // Danh sách lựa chọn sắp xếp câu chuyện
    const sort = document.querySelector("#sortStories");


    // =====================================================
    // 2. KHỞI TẠO CÁC BỘ LỌC
    // =====================================================

    // Bộ lọc thời kỳ
    // all: Hiển thị tất cả thời kỳ
    let era = "all";

    // Bộ lọc danh mục
    // all: Hiển thị tất cả danh mục
    let category = "all";

    // Bộ lọc khu vực
    // all: Hiển thị tất cả khu vực
    let region = "all";


    // =====================================================
    // 3. LẤY DỮ LIỆU CÂU CHUYỆN
    // =====================================================

    // Lấy danh sách câu chuyện từ biến toàn cục NEP_STORIES
    // Nếu không có dữ liệu, sử dụng mảng rỗng
    const data = window.NEP_STORIES || [];


    // =====================================================
    // 4. HÀM RENDER() - LỌC VÀ HIỂN THỊ CÂU CHUYỆN
    // =====================================================

    function render() {

        // Lấy từ khóa tìm kiếm
        // trim(): Loại bỏ khoảng trắng ở đầu và cuối
        // toLowerCase(): Chuyển về chữ thường để tìm kiếm không phân biệt hoa thường
        let q = search.value.trim().toLowerCase();


        // -------------------------------------------------
        // LỌC DANH SÁCH CÂU CHUYỆN
        // -------------------------------------------------

        let items = data.filter(s =>

            // Lọc theo thời kỳ
            (era === "all" || s.era === era)

            // Lọc theo danh mục
            && (category === "all" || s.category === category)

            // Lọc theo khu vực
            && (region === "all" || s.region === region)

            // Tìm kiếm theo tiêu đề, danh mục, khu vực và nội dung giới thiệu
            && (
                `${s.title} ${s.category} ${s.region} ${s.excerpt}`
                    .toLowerCase()
                    .includes(q)
            )
        );


        // -------------------------------------------------
        // SẮP XẾP KẾT QUẢ
        // -------------------------------------------------

        // Nếu người dùng chọn AZ, sắp xếp theo tên từ A đến Z
        if (sort.value === "az") {
            items.sort((a, b) => a.title.localeCompare(b.title, "vi"));
        }


        // -------------------------------------------------
        // CẬP NHẬT SỐ LƯỢNG KẾT QUẢ
        // -------------------------------------------------

        count.textContent = items.length + " CÂU CHUYỆN ĐƯỢC TÌM THẤY";


        // -------------------------------------------------
        // HIỂN THỊ DANH SÁCH CÂU CHUYỆN
        // -------------------------------------------------

        // Chuyển từng câu chuyện thành một thẻ HTML
        // Nếu không có kết quả, hiển thị thông báo phù hợp
        grid.innerHTML = items.map(s => `
            <article class="card">

                <!-- Liên kết đến trang chi tiết câu chuyện -->
                <a href="story-detail.html?id=${s.id}">

                    <!-- Hình ảnh đại diện -->
                    <div class="card-image">
                        <img
                            src="${s.cover}"
                            alt="${s.title}"
                            loading="lazy"
                        >
                    </div>

                    <!-- Thông tin danh mục và khu vực -->
                    <div class="card-meta">
                        <span>${s.category}</span>
                        <span>${s.region}</span>
                    </div>

                    <!-- Tiêu đề câu chuyện -->
                    <h3>${s.title}</h3>

                    <!-- Nội dung giới thiệu -->
                    <p>${s.excerpt}</p>

                </a>

                <!-- Nút lưu câu chuyện vào danh sách yêu thích -->
                <button class="chip" data-fav="${s.id}">
                    ♡ LƯU LẠI
                </button>

            </article>
        `).join("") || '<div class="empty-state">Không tìm thấy câu chuyện phù hợp.</div>';


        // -------------------------------------------------
        // XỬ LÝ SỰ KIỆN LƯU CÂU CHUYỆN
        // -------------------------------------------------

        // Lấy tất cả các nút có thuộc tính data-fav
        grid.querySelectorAll("[data-fav]").forEach(b => {

            // Xử lý khi người dùng nhấn nút lưu
            b.onclick = () => {

                // Thay đổi trạng thái yêu thích
                let yes = NEP.toggleFavorite(b.dataset.fav);

                // Cập nhật nội dung nút theo trạng thái mới
                b.textContent = yes ? "♥ ĐÃ LƯU" : "♡ LƯU LẠI";

                // Hiển thị thông báo tương ứng
                NEP.toast(yes ? "Đã lưu" : "Đã bỏ lưu");
            };
        });
    }


    // =====================================================
    // 5. XỬ LÝ CHỨC NĂNG TÌM KIẾM
    // =====================================================

    // Mỗi khi người dùng nhập hoặc xóa từ khóa,
    // gọi render() để cập nhật kết quả
    search.oninput = render;


    // =====================================================
    // 6. XỬ LÝ CHỨC NĂNG SẮP XẾP
    // =====================================================

    // Khi người dùng thay đổi lựa chọn sắp xếp,
    // cập nhật lại danh sách câu chuyện
    sort.onchange = render;


    // =====================================================
    // 7. XỬ LÝ BỘ LỌC THỜI KỲ
    // =====================================================

    // Lấy tất cả nút có thuộc tính data-era
    document.querySelectorAll("[data-era]").forEach(b => {

        // Xử lý khi người dùng chọn một thời kỳ
        b.onclick = () => {

            // Cập nhật giá trị bộ lọc thời kỳ
            era = b.dataset.era;

            // Cập nhật trạng thái active cho các nút
            document.querySelectorAll("[data-era]").forEach(x =>
                x.classList.toggle("active", x === b)
            );

            // Hiển thị lại kết quả sau khi lọc
            render();
        };
    });


    // =====================================================
    // 8. XỬ LÝ BỘ LỌC DANH MỤC
    // =====================================================

    // Lấy tất cả nút có thuộc tính data-category
    document.querySelectorAll("[data-category]").forEach(b => {

        // Xử lý khi người dùng chọn một danh mục
        b.onclick = () => {

            // Cập nhật giá trị bộ lọc danh mục
            category = b.dataset.category;

            // Cập nhật trạng thái active cho các nút
            document.querySelectorAll("[data-category]").forEach(x =>
                x.classList.toggle("active", x === b)
            );

            // Hiển thị lại kết quả sau khi lọc
            render();
        };
    });


    // =====================================================
    // 9. XỬ LÝ BỘ LỌC KHU VỰC
    // =====================================================

    // Lấy tất cả nút có thuộc tính data-region
    document.querySelectorAll("[data-region]").forEach(b => {

        // Xử lý khi người dùng chọn một khu vực
        b.onclick = () => {

            // Cập nhật giá trị bộ lọc khu vực
            region = b.dataset.region;

            // Cập nhật trạng thái active cho các nút
            document.querySelectorAll("[data-region]").forEach(x =>
                x.classList.toggle("active", x === b)
            );

            // Hiển thị lại kết quả sau khi lọc
            render();
        };
    });


    // =====================================================
    // 10. HIỂN THỊ DỮ LIỆU BAN ĐẦU
    // =====================================================

    // Gọi render() lần đầu để hiển thị toàn bộ câu chuyện
    render();

})();
