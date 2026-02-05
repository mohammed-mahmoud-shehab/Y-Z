let pass = document.getElementById('pass');
// let shoo = document.getElementsByClassName('shoo');
let submit = document.getElementById('submit');
let shoo = document.querySelectorAll('.shoo');

let cod = (921994);

document.getElementById("loginForm").addEventListener("submit", function(event) {
    event.preventDefault();
    
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    const message = document.getElementById("message");

    // بيانات تسجيل دخول بسيطة (غير آمنة)
    const validUsername = "mohamed";
    const validPassword = "921994";

    if (username === validUsername && password === validPassword) {
        message.style.color = "green";
        message.textContent = "تم تسجيل الدخول بنجاح!";
        // document.getElementById('shoo').style.display = "none";
        // document.getElementsByClassName('.shoo').style.display = "none";
        // document.querySelectorAll('shoo').style.display = "block";
        shoo.forEach(shoo => {shoo.style.display = 'block'});
        // إعادة توجيه أو تنفيذ إجراءات بعد تسجيل الدخول
        // window.location.href = "dashboard.html";
    } else {
        message.textContent = "اسم المستخدم أو كلمة المرور غير صحيحة.";
    }
});
