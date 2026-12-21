(() => {
    "use strict"; 

    /* =====================================================
       1. HÀM TRUY VẤN DOM
       ===================================================== */

    // Lấy phần tử đầu tiên khớp với selector
    const $ = (s, c = document) => c.querySelector(s);

    // Lấy tất cả phần tử khớp với selector và chuyển thành mảng
    const $$ = (s, c = document) => [...c.querySelectorAll(s)];


    /* =====================================================
       2. CẤU HÌNH ĐƯỜNG DẪN
       ===================================================== */

    // Lấy tiền tố đường dẫn từ thuộc tính data-prefix của body
    const pathPrefix = document.body.dataset.prefix || "";


    /* =====================================================
       3. FLOATING MENU - MENU ĐIỀU HƯỚNG NỔI
       ===================================================== */

    // Lấy các thành phần của menu
    const menu = $(".floating-menu");
    const backdrop = $(".menu-backdrop");
    const toggle = $(".menu-toggle");

    // Hàm mở hoặc đóng menu
    function setMenu(open) {
        if (!menu) return;

        menu.classList.toggle("open", open);
        backdrop?.classList.toggle("open", open);

        // Cập nhật trạng thái menu cho trình đọc màn hình
        toggle?.setAttribute("aria-expanded", String(open));
    }

    // Sự kiện nhấn nút menu
    toggle?.addEventListener("click", () => {
        setMenu(!menu.classList.contains("open"));
    });

    // Nhấn vào lớp nền để đóng menu
    backdrop?.addEventListener("click", () => {
        setMenu(false);
    });

    // Nhấn phím Escape để đóng menu
    document.addEventListener("keydown", e => {
        if (e.key === "Escape") {
            setMenu(false);
        }
    });

    // Đóng menu sau khi người dùng chọn một liên kết
    $$(".floating-menu a").forEach(a => {
        a.addEventListener("click", () => setMenu(false));
    });


    /* =====================================================
       4. THEME TOGGLE - CHUYỂN ĐỔI SÁNG / TỐI
       ===================================================== */

    // Lấy nút chuyển đổi giao diện
    const themeButton = $("#themeToggle");

    // Kiểm tra chế độ giao diện đã lưu
    if (localStorage.getItem("nep-theme") === "dark") {
        document.body.classList.add("dark");
    }

    // Cập nhật biểu tượng trên nút giao diện
    function updateTheme() {
        if (themeButton) {
            themeButton.textContent =
                document.body.classList.contains("dark") ? "☼" : "◐";
        }
    }

    // Cập nhật biểu tượng khi tải trang
    updateTheme();

    // Sự kiện chuyển đổi chế độ sáng / tối
    themeButton?.addEventListener("click", () => {
        document.body.classList.toggle("dark");

        // Lưu lựa chọn giao diện vào localStorage
        localStorage.setItem(
            "nep-theme",
            document.body.classList.contains("dark") ? "dark" : "light"
        );

        updateTheme();
    });


    /* =====================================================
       5. REVEAL - HIỆU ỨNG HIỆN NỘI DUNG KHI CUỘN
       ===================================================== */

    // Lấy tất cả phần tử cần áp dụng hiệu ứng
    const reveals = $$(".reveal");

    // Kiểm tra trình duyệt có hỗ trợ IntersectionObserver không
    if ("IntersectionObserver" in window) {

        // Tạo bộ theo dõi phần tử xuất hiện trong màn hình
        const io = new IntersectionObserver(
            entries => entries.forEach(e => {

                // Kiểm tra phần tử đã xuất hiện trong vùng nhìn thấy
                if (e.isIntersecting) {
                    e.target.classList.add("visible");

                    // Ngừng theo dõi sau khi phần tử đã hiển thị
                    io.unobserve(e.target);
                }

            }),
            {
                threshold: .1
            }
        );

        // Theo dõi từng phần tử có class reveal
        reveals.forEach(el => io.observe(el));

    } else {

        // Nếu trình duyệt không hỗ trợ thì hiển thị ngay
        reveals.forEach(el => el.classList.add("visible"));
    }


    /* =====================================================
       6. TOAST - BIẾN QUẢN LÝ THÔNG BÁO
       ===================================================== */

    // Biến lưu bộ đếm thời gian ẩn thông báo
    let toastTimer;


    /* =====================================================
       7. NEP OBJECT - CÁC HÀM DÙNG CHUNG
       ===================================================== */

    window.NEP = {

        // Đọc dữ liệu từ localStorage
        get(key, fallback = []) {
            try {
                return JSON.parse(localStorage.getItem(key)) ?? fallback;
            } catch {
                return fallback;
            }
        },


        // Lưu dữ liệu vào localStorage
        set(key, value) {
            localStorage.setItem(key, JSON.stringify(value));
        },


        // Hiển thị thông báo trên màn hình
        toast(message) {

            // Tìm phần tử thông báo
            let t = $("#toast");

            // Nếu chưa tồn tại thì tạo mới
            if (!t) {
                t = document.createElement("div");

                t.id = "toast";
                t.className = "toast";

                document.body.append(t);
            }

            // Cập nhật nội dung thông báo
            t.textContent = message;

            // Hiển thị thông báo
            t.classList.add("show");

            // Xóa bộ đếm cũ nếu người dùng kích hoạt thông báo mới
            clearTimeout(toastTimer);

            // Tự động ẩn thông báo sau 2,5 giây
            toastTimer = setTimeout(
                () => t.classList.remove("show"),
                2500
            );
        },


        // Lấy danh sách ID các câu chuyện đã yêu thích
        savedIds() {
            return this.get("nep-favorites", []);
        },


        // Thêm hoặc xóa một câu chuyện khỏi danh sách yêu thích
        toggleFavorite(id) {

            // Lấy danh sách yêu thích hiện tại
            let ids = this.savedIds();

            // Nếu đã tồn tại thì xóa, nếu chưa có thì thêm vào
            ids = ids.includes(id)
                ? ids.filter(x => x !== id)
                : [...ids, id];

            // Lưu danh sách mới
            this.set("nep-favorites", ids);

            // Trả về trạng thái câu chuyện sau khi thay đổi
            return ids.includes(id);
        }
    };


    /* =====================================================
       8. FAVORITE - XỬ LÝ NÚT YÊU THÍCH
       ===================================================== */

    // Lấy tất cả nút có thuộc tính data-favorite
    $$("[data-favorite]").forEach(btn => {

        // Lấy ID câu chuyện từ thuộc tính data-favorite
        const id = btn.dataset.favorite;

        // Cập nhật trạng thái nút dựa trên dữ liệu đã lưu
        btn.classList.toggle(
            "active",
            NEP.savedIds().includes(id)
        );

        // Xử lý khi người dùng nhấn nút yêu thích
        btn.addEventListener("click", () => {

            // Thêm hoặc xóa câu chuyện khỏi danh sách yêu thích
            const saved = NEP.toggleFavorite(id);

            // Cập nhật nội dung nút
            btn.textContent = saved
                ? "♥ ĐÃ LƯU"
                : "♡ LƯU LẠI";

            // Hiển thị thông báo tương ứng
            NEP.toast(
                saved
                    ? "Đã thêm vào bộ sưu tập"
                    : "Đã bỏ khỏi bộ sưu tập"
            );
        });
    });

})();
