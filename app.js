$(function () {
  console.log("Loaded");
});
$(function () {
  if ($(window).width() > 991) {
    $('.dropdown').hover(
      function () {
        $(this).addClass('show');
      },
      function () {
        $(this).removeClass('show');
      }
    );
  }
});
