(() => {

    /* =====================================================
       1. KHAI BÁO BIẾN VÀ LẤY CÁC PHẦN TỬ HTML
       ===================================================== */

    // Chế độ mặc định là đăng nhập
    let mode = "login";

    // Các nút chuyển đổi đăng nhập và đăng ký
    const tabs = document.querySelectorAll("[data-tab]");

    // Nhóm nhập tên tài khoản
    const name = document.querySelector("#nameGroup");

    // Tiêu đề biểu mẫu
    const heading = document.querySelector("#accountHeading");

    // Nút gửi biểu mẫu
    const submit = document.querySelector("#accountSubmit");

    // Khu vực hiển thị thông báo
    const msg = document.querySelector("#accountMessage");


    /* =====================================================
       2. HÀM SET - CHUYỂN ĐỔI CHẾ ĐỘ TÀI KHOẢN
       ===================================================== */

    function set(m) {

        // Cập nhật chế độ hiện tại
        mode = m;

        // Cập nhật trạng thái active của các tab
        tabs.forEach(b => {
            b.classList.toggle("active", b.dataset.tab === m);
        });

        // Chỉ hiển thị trường nhập tên khi đăng ký
        name.hidden = m !== "register";

        // Thay đổi tiêu đề biểu mẫu
        heading.textContent = m === "login"
            ? "TRỞ LẠI."
            : "TẠO TÀI KHOẢN.";

        // Thay đổi nội dung nút gửi
        submit.textContent = m === "login"
            ? "ĐĂNG NHẬP ↗"
            : "ĐĂNG KÝ ↗";

        // Xóa thông báo cũ
        msg.textContent = "";
    }


    /* =====================================================
       3. XỬ LÝ CHUYỂN TAB ĐĂNG NHẬP / ĐĂNG KÝ
       ===================================================== */

    tabs.forEach(b => {

        // Khi nhấn tab, chuyển sang chế độ tương ứng
        b.onclick = () => set(b.dataset.tab);

    });


    /* =====================================================
       4. XỬ LÝ GỬI BIỂU MẪU TÀI KHOẢN
       ===================================================== */

    document.querySelector("#accountForm").onsubmit = e => {

        // Ngăn trình duyệt tải lại trang
        e.preventDefault();


        /* =================================================
           4.1. LẤY DỮ LIỆU NGƯỜI DÙNG
           ================================================= */

        // Lấy email, loại bỏ khoảng trắng và chuyển thành chữ thường
        let email = document
            .querySelector("#accountEmail")
            .value
            .trim()
            .toLowerCase();

        // Lấy mật khẩu
        let pass = document.querySelector("#accountPassword").value;

        // Lấy danh sách tài khoản demo từ localStorage
        let users = NEP.get("nep-demo-users", []);


        /* =================================================
           4.2. XỬ LÝ ĐĂNG KÝ TÀI KHOẢN
           ================================================= */

        if (mode === "register") {

            // Kiểm tra email đã tồn tại hay chưa
            if (users.some(u => u.email === email)) {

                msg.textContent = "Email đã được đăng ký.";
                return;
            }

            // Thêm tài khoản mới vào danh sách
            users.push({

                // Tạo ID tài khoản dựa trên thời gian hiện tại
                id: "u" + Date.now(),

                email,

                // Lưu mật khẩu tài khoản demo
                password: pass,

                // Lấy tên người dùng hoặc sử dụng tên mặc định
                name:
                    document.querySelector("#accountName").value.trim()
                    || "Thành viên NẾP",

                // Lưu thời điểm tạo tài khoản
                createdAt: new Date().toISOString()
            });

            // Lưu danh sách tài khoản mới
            NEP.set("nep-demo-users", users);

            // Chuyển về chế độ đăng nhập
            set("login");

            // Hiển thị thông báo đăng ký thành công
            msg.textContent = "Đăng ký thành công. Hãy đăng nhập.";

        } else {


            /* =================================================
               4.3. XỬ LÝ ĐĂNG NHẬP TÀI KHOẢN
               ================================================= */

            // Tìm tài khoản có email và mật khẩu trùng khớp
            let u = users.find(
                x => x.email === email && x.password === pass
            );

            // Nếu không tìm thấy tài khoản phù hợp
            if (!u) {

                msg.textContent =
                    "Thông tin không đúng hoặc chưa có tài khoản demo.";

                return;
            }


            /* =================================================
               4.4. TẠO PHIÊN ĐĂNG NHẬP
               ================================================= */

            // Lưu thông tin người dùng hiện tại vào sessionStorage
            sessionStorage.setItem(
                "nep-current-user",
                JSON.stringify({
                    id: u.id,
                    email: u.email,
                    name: u.name
                })
            );

            // Hiển thị lời chào người dùng
            msg.textContent = "Xin chào " + u.name + "! Phiên demo đã được tạo.";

            // Hiển thị thông báo đăng nhập thành công
            NEP.toast("Đăng nhập demo thành công");
        }
    };

})();
