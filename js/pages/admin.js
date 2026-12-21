(() => {

    /* =====================================================
       1. KHAI BÁO VÀ LẤY CÁC PHẦN TỬ HTML
       ===================================================== */

    // Khu vực hiển thị nội dung quản trị
    const content = document.querySelector("#adminContent");

    // Tiêu đề khu vực quản trị
    const title = document.querySelector("#adminTitle");


    /* =====================================================
       2. HÀM ESC - XỬ LÝ KÝ TỰ HTML ĐẶC BIỆT
       ===================================================== */

    function esc(s) {

        // Chuyển dữ liệu thành chuỗi và mã hóa các ký tự HTML
        return String(s).replace(/[&<>"']/g, c => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        }[c]));
    }


    /* =====================================================
       3. HÀM RENDER - HIỂN THỊ NỘI DUNG QUẢN TRỊ
       ===================================================== */

    function render(tab = "overview") {

        /* =================================================
           3.1. LẤY DỮ LIỆU TỪ LOCALSTORAGE
           ================================================= */

        // Danh sách bài viết do người dùng đóng góp
        let subs = NEP.get("nep-submissions", []);

        // Danh sách email đăng ký
        let emails = NEP.get("nep-subscribers", []);

        // Danh sách tài khoản demo
        let users = NEP.get("nep-demo-users", []);


        /* =================================================
           3.2. CẬP NHẬT CÁC THỐNG KÊ
           ================================================= */

        // Đếm số bài viết đang chờ duyệt
        document.querySelector("#statSubmissions").textContent =
            subs.filter(x => x.status === "Chờ duyệt").length;

        // Đếm số email đăng ký
        document.querySelector("#statSubscribers").textContent =
            emails.length;

        // Đếm số tài khoản người dùng
        document.querySelector("#statUsers").textContent =
            users.length;


        /* =================================================
           3.3. CẬP NHẬT TRẠNG THÁI MENU QUẢN TRỊ
           ================================================= */

        document.querySelectorAll("[data-admin-tab]").forEach(b => {

            // Đánh dấu nút đang được chọn
            b.classList.toggle(
                "active",
                b.dataset.adminTab === tab
            );
        });


        /* =================================================
           4. TAB OVERVIEW - TỔNG QUAN
           ================================================= */

        if (tab === "overview") {

            // Cập nhật tiêu đề
            title.textContent = "TỔNG QUAN.";

            // Hiển thị nội dung bảng điều khiển
            content.innerHTML = `
                <div class="panel">

                    <span class="eyebrow">
                        WELCOME BACK
                    </span>

                    <h2>BẢNG ĐIỀU KHIỂN NẾP.</h2>

                    <p class="lead">
                        Quản lý dữ liệu demo lưu trên trình duyệt hiện tại.
                        Đây chưa phải hệ thống quản trị có máy chủ.
                    </p>

                </div>
            `;
        }


        /* =================================================
           5. TAB SUBMISSIONS - QUẢN LÝ BÀI ĐÓNG GÓP
           ================================================= */

        if (tab === "submissions") {

            // Cập nhật tiêu đề
            title.textContent = "BÀI ĐÓNG GÓP.";

            // Tạo bảng danh sách bài đóng góp
            content.innerHTML = `
                <div class="admin-table-wrap">

                    <table class="admin-table">

                        <thead>
                            <tr>
                                <th>TIÊU ĐỀ</th>
                                <th>NGƯỜI GỬI</th>
                                <th>CHỦ ĐỀ</th>
                                <th>TRẠNG THÁI</th>
                                <th>THAO TÁC</th>
                            </tr>
                        </thead>

                        <tbody>

                            ${subs.map(s => `
                                <tr>

                                    <td>${esc(s.title)}</td>

                                    <td>${esc(s.name)}</td>

                                    <td>${esc(s.category)}</td>

                                    <td class="status">
                                        ${s.status}
                                    </td>

                                    <td>
                                        <div class="admin-actions">

                                            <button data-approve="${s.id}">
                                                Duyệt
                                            </button>

                                            <button data-delete="${s.id}">
                                                Xóa
                                            </button>

                                        </div>
                                    </td>

                                </tr>
                            `).join("") || `
                                <tr>
                                    <td colspan="5">
                                        Chưa có bài đóng góp.
                                    </td>
                                </tr>
                            `}

                        </tbody>

                    </table>

                </div>
            `;
        }


        /* =================================================
           6. TAB SUBSCRIBERS - QUẢN LÝ EMAIL ĐĂNG KÝ
           ================================================= */

        if (tab === "subscribers") {

            // Cập nhật tiêu đề
            title.textContent = "EMAIL ĐĂNG KÝ.";

            // Hiển thị danh sách email
            content.innerHTML = `
                <table class="admin-table">

                    <tbody>

                        ${emails.map(e => `
                            <tr>
                                <td>${esc(e)}</td>
                            </tr>
                        `).join("") || `
                            <tr>
                                <td>Chưa có email.</td>
                            </tr>
                        `}

                    </tbody>

                </table>
            `;
        }


        /* =================================================
           7. TAB USERS - QUẢN LÝ NGƯỜI DÙNG DEMO
           ================================================= */

        if (tab === "users") {

            // Cập nhật tiêu đề
            title.textContent = "NGƯỜI DÙNG DEMO.";

            // Hiển thị danh sách người dùng
            content.innerHTML = `
                <table class="admin-table">

                    <tbody>

                        ${users.map(u => `
                            <tr>

                                <td>${esc(u.name)}</td>

                                <td>${esc(u.email)}</td>

                            </tr>
                        `).join("") || `
                            <tr>
                                <td>Chưa có tài khoản.</td>
                            </tr>
                        `}

                    </tbody>

                </table>
            `;
        }


        /* =================================================
           8. XỬ LÝ DUYỆT BÀI ĐÓNG GÓP
           ================================================= */

        // Lấy tất cả nút có thuộc tính data-approve
        content.querySelectorAll("[data-approve]").forEach(b => {

            b.onclick = () => {

                // Lấy lại danh sách bài đóng góp mới nhất
                let a = NEP.get("nep-submissions", []);

                // Tìm bài viết theo ID
                let x = a.find(s => s.id === b.dataset.approve);

                // Nếu tìm thấy thì cập nhật trạng thái
                if (x) {
                    x.status = "Đã duyệt";
                }

                // Lưu danh sách sau khi cập nhật
                NEP.set("nep-submissions", a);

                // Tải lại tab bài đóng góp
                render("submissions");
            };
        });


        /* =================================================
           9. XỬ LÝ XÓA BÀI ĐÓNG GÓP
           ================================================= */

        // Lấy tất cả nút có thuộc tính data-delete
        content.querySelectorAll("[data-delete]").forEach(b => {

            b.onclick = () => {

                // Lấy danh sách bài viết hiện tại
                let a = NEP.get("nep-submissions", []);

                // Lọc bỏ bài viết có ID trùng với ID cần xóa
                NEP.set(
                    "nep-submissions",
                    a.filter(s => s.id !== b.dataset.delete)
                );

                // Tải lại danh sách bài đóng góp
                render("submissions");
            };
        });

    }


    /* =====================================================
       10. XỬ LÝ CHUYỂN ĐỔI CÁC TAB QUẢN TRỊ
       ===================================================== */

    document.querySelectorAll("[data-admin-tab]").forEach(b => {

        // Khi nhấn nút, hiển thị tab tương ứng
        b.onclick = () => render(b.dataset.adminTab);

    });


    /* =====================================================
       11. KHỞI TẠO TRANG QUẢN TRỊ
       ===================================================== */

    // Mặc định hiển thị tab tổng quan
    render();

})();
