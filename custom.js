// Smooth scroll for navbar links
$(document).ready(function () {
  $(".navbar-nav a").click(function (event) {
    if (this.hash !== "") {
      event.preventDefault();
      const hash = this.hash;
      $("html, body").animate({
        scrollTop: $(hash).offset().top - 70
      }, 800);
    }
  });

  // Toggle team section
  $("#toggleBtn").click(function () {
    $("#teamList").fadeToggle(600);
  });

  // Validate contact form
  $("#contactForm").submit(function (e) {
    e.preventDefault();
    let name = $("#name").val().trim();
    let email = $("#email").val().trim();
    let subject = $("#subject").val().trim();
    let message = $("#message").val().trim();
    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    if (!name || !email || !subject || !message) {
      alert("⚠️ Vui lòng điền đầy đủ thông tin!");
      return;
    }

    if (!emailPattern.test(email)) {
      alert("❌ Email không hợp lệ!");
      return;
    }

    alert("✅ Gửi liên hệ thành công!");
    $("#contactForm")[0].reset();
  });
});
