$(document).ready(function () {

    const API_URL = "https://6921c4d2512fb4140be148ea.mockapi.io/api/khanhtoan/user";

    const $container = $('#container');
    const $signUpButton = $('#signUp');
    const $signInButton = $('#signIn');
    const $registerLink = $('#register-link');

    $signUpButton.on('click', () => $container.addClass('right-panel-active'));
    $signInButton.on('click', () => $container.removeClass('right-panel-active'));
    $registerLink.on('click', (e) => {
        e.preventDefault(); 
        $container.addClass('right-panel-active');
    });

    function handlePasswordToggle($toggleButton, $passwordInput) {
        $toggleButton.on('click', function () {

            const currentType = $passwordInput.attr('type');

            const newType = currentType === 'password' ? 'text' : 'password';
            $passwordInput.attr('type', newType);

            $(this).toggleClass('fa-eye fa-eye-slash');
        });
    }

    handlePasswordToggle($('#toggleSignInPassword'), $('#signInPassword'));
    handlePasswordToggle($('#toggleSignUpPassword'), $('#signUpPassword'));

    $(".sign-up-container form").on("submit", function (e) {
        e.preventDefault(); 

        let name = $(this).find("input[type='text']").val().trim();
        let email = $(this).find("input[type='email']").val().trim();
        let password = $("#signUpPassword").val().trim();

    
        if (!name || !email || !password) {
            alert("Vui lòng điền đầy đủ thông tin!");
            return;
        }

        $.get(API_URL, function (users) {
            const isExist = users.some(u => u.email === email);
            if (isExist) {
                alert("Email đã tồn tại! Vui lòng dùng email khác.");
                return;
            }

            $.post(API_URL, {
                name: name,
                email: email,
                password: password,
                createdAt: new Date().toISOString()
            }, function () {

                alert("Đăng ký thành công! Mời bạn đăng nhập.");
                $container.removeClass("right-panel-active");
            });

        });
    });

    $(".sign-in-container form").on("submit", function (e) {
        e.preventDefault();

        let email = $(this).find("input[type='email']").val().trim();
        let password = $("#signInPassword").val().trim();

        if (!email || !password) {
            alert("Nhập đầy đủ Email và Mật khẩu!");
            return;
        }
        $.get(API_URL, function (users) {

            const user = users.find(u => u.email === email && u.password === password);

            if (!user) {
                alert("Sai email hoặc mật khẩu!");
                return;
            }
            alert("Đăng nhập thành công! Xin chào " + user.name);
            window.location.href = "home.html";  
        });
    });

});
