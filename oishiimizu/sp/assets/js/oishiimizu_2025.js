// Loading
$(function() {
  var h = $(window).height(); // ブラウザウィンドウの高さを取得する
  $('#loader-bg ,#loader').height(h).css('display','block');//ローディング画像を表示
});
$(window).on('load', function () { // 読み込み完了したら実行する
  $('#loader-bg').delay(900).fadeOut(800);// ローディングを隠す
  $('#loader').delay(600).fadeOut(300);
  $('#oishiimizu').css('display', 'block');
});

// 要素が画面内に入ったらclass付与
$(window).scroll(function () {
    addActiveClassOnScroll('.badge', 250);
    addActiveClassOnScroll('h2', 150);
    addActiveClassOnScroll('.animation_wrap', 100);
    addActiveClassOnScroll('.fade-in', 150);
});

function addActiveClassOnScroll(selector, defaultTop) {
    $(selector).each(function () {
        var hit = $(this).offset().top;
        var scroll = $(window).scrollTop();
        var wHeight = $(window).height();
        var customTop = $(this).data('effect') !== undefined ? $(this).data('effect') : defaultTop;
        
        if (hit + customTop < wHeight + scroll) {
            $(this).addClass("is-active");
        }
    });
}



  // slick
	$('.mv_slider').slick({
        arrows:false,
        autoplay:true,
        autoplaySpeed: 7500,
        speed: 1500,
        dots:true,
        pauseOnHover:false,
      });
  
      $('.slider').slick({
        centerMode: true,
        slidesToShow: 1,
        variableWidth: true
      });