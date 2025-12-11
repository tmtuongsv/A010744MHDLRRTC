// no-copy.js
document.addEventListener('DOMContentLoaded', function () {
  // Vô hiệu hóa chuột phải
  document.addEventListener('contextmenu', function (e) {
    e.preventDefault();
  });

  // Vô hiệu hóa tổ hợp Ctrl+C và các phím copy
  document.addEventListener('copy', function (e) {
    e.preventDefault();
  });
});