$(document).ready(function() {
  $("#sendBtn").click(function() {
    let fullname = $("#fullname").val().trim();
    let email = $("#email").val().trim();
    let gender = $("input[name='gender']:checked").val();
    let subject = $("#check").val();
    let title = $("#title").val().trim();
    let content = $("#content").val().trim();

    let errorMsg = "";

    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (fullname === "") errorMsg += "• Vui lòng nhập họ tên.<br>";
    if (email === "") {
      errorMsg += "• Vui lòng nhập email.<br>";
    } else if (!emailPattern.test(email)) {
      errorMsg += "• Email không hợp lệ (ví dụ: ten@gmail.com).<br>";
    }
    if (!gender) errorMsg += "• Vui lòng chọn giới tính.<br>";
    if (subject === "") errorMsg += "• Vui lòng chọn chủ đề.<br>";
    if (title === "") errorMsg += "• Vui lòng nhập tiêu đề.<br>";
    if (content === "") errorMsg += "• Vui lòng nhập nội dung.<br>";

    if (errorMsg !== "") {
      $("#errorMsg").html(errorMsg).css("color", "red");
    } else {
      $("#errorMsg").html("Gửi thành công!").css("color", "green");
    }
  });
});
