document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("registrationForm");
    
    // ดึงค่า Element ของฟิลด์ข้อมูลที่ต้องการทำ Validation
    const username = document.getElementById("username");
    const email = document.getElementById("email");
    const password = document.getElementById("password");
    const eduLevel = document.getElementById("edu-level");
    const address = document.getElementById("address");
    const agree = document.getElementById("agree");

    // ฟังก์ชันสำหรับใส่เอฟเฟกต์สีแดงเมื่อ Error
    function setError(element, errorElement, message) {
        errorElement.textContent = message;
        element.classList.add("invalid");
    }

    // ฟังก์ชันสำหรับล้างสถานะ Error เมื่อข้อมูลถูกต้อง
    function clearError(element, errorElement) {
        errorElement.textContent = "";
        element.classList.remove("invalid");
    }

    // 🟢 Validation จุดที่ 1: ตรวจสอบ Username เรียบไทม์
    username.addEventListener("input", function () {
        const usernameError = document.getElementById("usernameError");
        if (username.value.trim() === "") {
            setError(username, usernameError, "❌ โปรดกรอกชื่อผู้ใช้งาน");
        } else if (username.value.length < 4) {
            setError(username, usernameError, "❌ ชื่อผู้ใช้งานต้องมีความยาวอย่างน้อย 4 ตัวอักษร");
        } else {
            clearError(username, usernameError);
        }
    });

    // 🟢 Validation จุดที่ 2: ตรวจสอบ Email เรียบไทม์
    email.addEventListener("input", function () {
        const emailError = document.getElementById("emailError");
        const emailPattern = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
        
        if (email.value.trim() === "") {
            setError(email, emailError, "❌ โปรดกรอกอีเมลของคุณ");
        } else if (!emailPattern.test(email.value)) {
            setError(email, emailError, "❌ รูปแบบอีเมลไม่ถูกต้อง (ตัวอย่าง: name@domain.com)");
        } else {
            clearError(email, emailError);
        }
    });

    // 🟢 Validation จุดที่ 3: ตรวจสอบ Password เรียบไทม์
    password.addEventListener("input", function () {
        const passwordError = document.getElementById("passwordError");
        // Regex เช็คว่าต้องมีพิมพ์ใหญ่ (A-Z) พิมพ์เล็ก (a-z) และตัวเลข (0-9)
        const hasUpperCase = /[A-Z]/.test(password.value);
        const hasLowerCase = /[a-z]/.test(password.value);
        const hasNumbers = /\d/.test(password.value);

        if (password.value.length < 8) {
            setError(password, passwordError, "❌ รหัสผ่านต้องมีความยาวอย่างน้อย 8 ตัวอักษร");
        } else if (!hasUpperCase || !hasLowerCase || !hasNumbers) {
            setError(password, passwordError, "❌ รหัสผ่านต้องประกอบด้วย อักษรพิมพ์ใหญ่, พิมพ์เล็ก และตัวเลข");
        } else {
            clearError(password, passwordError);
        }
    });

    // ตรวจสอบการส่งข้อมูลเมื่อกดปุ่ม Submit
    form.addEventListener("submit", function (event) {
        let isFormValid = true;

        // เช็ควิทยุเพศ (Radio Button)
        const genderError = document.getElementById("genderError");
        const genders = document.getElementsByName("gender");
        let genderSelected = false;
        for (const gender of genders) {
            if (gender.checked) {
                genderSelected = true;
                break;
            }
        }
        if (!genderSelected) {
            genderError.textContent = "❌ โปรดเลือกเพศสภาพของคุณ";
            isFormValid = false;
        } else {
            genderError.textContent = "";
        }

        // เช็ค Select ระดับชั้น
        const eduLevelError = document.getElementById("eduLevelError");
        if (eduLevel.value === "") {
            setError(eduLevel, eduLevelError, "❌ โปรดเลือกระดับชั้นการศึกษา");
            isFormValid = false;
        }

        // เช็ค Textarea ที่อยู่
        const addressError = document.getElementById("addressError");
        if (address.value.trim() === "") {
            setError(address, addressError, "❌ โปรดกรอกข้อมูลที่อยู่ปัจจุบัน");
            isFormValid = false;
        }

        // เช็ค Checkbox ข้อตกลง
        const agreeError = document.getElementById("agreeError");
        if (!agree.checked) {
            agreeError.textContent = "❌ คุณต้องยอมรับเงื่อนไขเพื่อส่งใบสมัคร";
            isFormValid = false;
        } else {
            agreeError.textContent = "";
        }

        // เช็คจุดหลัก 3 จุดอีกครั้งก่อนส่ง
        if (username.classList.contains("invalid") || email.classList.contains("invalid") || password.classList.contains("invalid")) {
            isFormValid = false;
        }

        // หากมีข้อมูลจุดใดไม่ถูกต้อง ให้ระงับการส่งฟอร์มขึ้นเซิร์ฟเวอร์
        if (!isFormValid) {
            event.preventDefault();
            alert("โปรดกรอกข้อมูลให้ถูกต้องและครบถ้วนตามเงื่อนไขก่อนส่งใบสมัครครับ");
        } else {
            event.preventDefault(); // บล็อกชั่วคราวเพื่อแสดงผลลัพธ์การสมัครสำเร็จ
            alert("🎉 ลงทะเบียนข้อมูลนักศึกษาใหม่สำเร็จเรียบร้อยครับ!");
        }
    });
});