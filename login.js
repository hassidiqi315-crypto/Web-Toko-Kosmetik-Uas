
document.addEventListener("DOMContentLoaded", function () {

    const loginForm = document.getElementById("loginForm");
    const registerForm = document.getElementById("registerForm");

    // Tombol lihat kata sandi
    document.querySelectorAll(".show-password")
        .forEach(button => {

            button.addEventListener("click", function () {

                const input = document.getElementById(
                    button.dataset.target
                );

                const showing = input.type === "text";

                input.type = showing ? "password" : "text";

                button.textContent = showing
                    ? "Lihat"
                    : "Sembunyikan";

            });

        });

    // Validasi email
    function validEmail(value) {

        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

    }

    // Menampilkan error
    function setFieldError(input, message) {

        const field = input.closest(".form-field");

        field.querySelector(".error-message").textContent = message;

        input.classList.toggle("invalid", Boolean(message));

    }

    // LOGIN
    if (loginForm) {

        loginForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const email = document.getElementById("email");
            const password = document.getElementById("password");

            const emailValid = validEmail(email.value.trim());
            const passwordValid = password.value.length >= 6;

            setFieldError(
                email,
                emailValid ? "" : "Masukkan email yang valid."
            );

            setFieldError(
                password,
                passwordValid ? "" : "Kata sandi minimal 6 karakter."
            );

            if (!emailValid || !passwordValid) return;

            const users = JSON.parse(
                localStorage.getItem("glowbeauty-users")
            ) || [];

            const user = users.find(item =>

                item.email === email.value.trim().toLowerCase() &&
                item.password === password.value

            );

            const message = document.getElementById("loginMessage");

            if (!user) {

                message.className = "auth-message error";

                message.textContent =
                    "Email atau kata sandi salah.";

                return;

            }

            // Simpan sesi login
            localStorage.setItem(
                "glowbeauty-session",
                JSON.stringify({
                    name: user.name,
                    email: user.email
                })
            );

            message.className = "auth-message success";

            message.textContent = "Login berhasil!";

            setTimeout(function () {

                window.location.href = "index.html";

            }, 500);

        });

    }

    // REGISTER
    if (registerForm) {

        registerForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const name = document.getElementById("name");
            const email = document.getElementById("email");
            const password = document.getElementById("password");
            const confirm = document.getElementById("confirmPassword");

            const checks = [

                [
                    name,
                    name.value.trim().length >= 3,
                    "Nama minimal 3 karakter."
                ],

                [
                    email,
                    validEmail(email.value.trim()),
                    "Email tidak valid."
                ],

                [
                    password,
                    password.value.length >= 6,
                    "Kata sandi minimal 6 karakter."
                ],

                [
                    confirm,
                    confirm.value !== "" &&
                    confirm.value === password.value,
                    "Kata sandi tidak sama."
                ]

            ];

            let valid = true;

            checks.forEach(([input, condition, message]) => {

                setFieldError(
                    input,
                    condition ? "" : message
                );

                if (!condition) valid = false;

            });

            if (!valid) return;

            const users = JSON.parse(
                localStorage.getItem("glowbeauty-users")
            ) || [];

            const normalizedEmail =
                email.value.trim().toLowerCase();

            const message = document.getElementById("registerMessage");

            // Periksa email yang sudah terdaftar
            if (users.some(user => user.email === normalizedEmail)) {

                message.className = "auth-message error";

                message.textContent =
                    "Email sudah terdaftar. Silakan login.";

                return;

            }

            // Simpan akun baru
            users.push({

                name: name.value.trim(),
                email: normalizedEmail,
                password: password.value

            });

            localStorage.setItem(
                "glowbeauty-users",
                JSON.stringify(users)
            );

            message.className = "auth-message success";

            message.textContent =
                "Pendaftaran berhasil! Silakan login.";

            setTimeout(function () {

                window.location.href = "login.html";

            }, 800);

        });

    }

    // Bersihkan pesan error saat pengguna mengetik
    document.querySelectorAll("input").forEach(input => {

        input.addEventListener("input", function () {

            const field = input.closest(".form-field");

            if (field) {

                field.querySelector(".error-message").textContent = "";

                input.classList.remove("invalid");

            }

        });

    });

});
