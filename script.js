document.addEventListener("DOMContentLoaded", () => {
    
    // 1. عناصر صفحة التسجيل والموقع الرئيسي
    const signupForm = document.getElementById("signup-form");
    const signupPage = document.getElementById("signup-page");
    const mainSite = document.getElementById("main-site");

    // نتحقق أولاً إذا كانت الفورم موجودة في الصفحة لتجنب أي خطأ في الانتقال
    if (signupForm) {
        signupForm.addEventListener("submit", (e) => {
            e.preventDefault(); // منع الصفحة من إعادة التحميل الافتراضية

            const nameInput = document.getElementById("username").value.trim();
            const emailInput = document.getElementById("email").value.trim();
            
            const nameError = document.getElementById("name-error");
            const emailError = document.getElementById("email-error");

            let isValid = true;

            // التحقق من الاسم (يجب أن يكون أكبر من حرفين)
            if (nameInput.length < 3) {
                if (nameError) nameError.textContent = "الرجاء إدخال اسم صحيح (3 أحرف على الأقل)";
                isValid = false;
            } else {
                if (nameError) nameError.textContent = "";
            }

            // التحقق من صيغة البريد الإلكتروني
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailPattern.test(emailInput)) {
                if (emailError) emailError.textContent = "الرجاء إدخال بريد إلكتروني صالح";
                isValid = false;
            } else {
                if (emailError) emailError.textContent = "";
            }

            // الانتقال للموقع الرئيسي في حال نجاح التحقق
            if (isValid) {
                if (signupPage && mainSite) {
                    signupPage.style.display = "none"; // إخفاء صفحة التسجيل تماماً
                    mainSite.classList.remove("hidden"); // إظهار الموقع الرئيسي
                    window.scrollTo(0, 0); // الصعود لأعلى الصفحة
                } else {
                    alert("حدث خطأ: تأكد من وجود id='signup-page' و id='main-site' في ملف HTML");
                }
            }
        });
    }

    // 2. زر العودة للأعلى (Scroll to Top)
    const scrollTopBtn = document.getElementById("scrollTopBtn");
    if (scrollTopBtn) {
        window.addEventListener("scroll", () => {
            if (window.scrollY > 300) {
                scrollTopBtn.style.display = "block";
            } else {
                scrollTopBtn.style.display = "none";
            }
        });

        scrollTopBtn.addEventListener("click", () => {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }

    // 3. رسالة تأكيد عند إرسال فورم التواصل
    const contactForm = document.getElementById("contact-form");
    if (contactForm) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();
            alert("🎉 شكراً لتواصلك معنا! تم إرسال رسالتك بنجاح.");
            contactForm.reset();
        });
    }
});