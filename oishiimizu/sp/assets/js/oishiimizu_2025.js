// Loading
$(function() {
  var h = $(window).height();
  $('#loader-bg ,#loader').height(h).css('display','block');
});

$(window).on('load', function () {
  $('#loader-bg').delay(900).fadeOut(800);
  $('#loader').delay(600).fadeOut(300);
  $('#oishiimizu').css('display', 'block');

  // mv_slider Swiper初期化
  new Swiper('.mv_slider', {
    loop: true,
    autoplay: true,
    speed: 1500,
    pagination: {
      el: '.mv-pagination',
      clickable: true,
    },
  });

  // initiatives Swiper初期化
  document.querySelectorAll('.initiatives_wrap').forEach(function(el) {
      new Swiper(el, {
          loop: true,
          slidesPerView: 'auto',
          slidesPerGroup: 1,
          centeredSlides: true,
          speed: 600,
          breakpoints: {
            769: {
              spaceBetween: 50,
            }
          },
          navigation: {
              nextEl: el.querySelector('.swiper-button-next'),
              prevEl: el.querySelector('.swiper-button-prev'),
          },
          pagination: {
              el: el.querySelector('.swiper-pagination'),
              clickable: true,
          },
      });
  });

  // rakuwaza Swiper初期化
  var rakuwazaBase = {
      centeredSlides: true,
      slidesPerView: 'auto',
      loop: true,
      speed: 600,
      on: {
          init: function() {
              this.slides.forEach(function(slide) {
                  slide.style.transition = '';
              });
          },
          transitionStart: function() {
              this.slides.forEach(function(slide) {
                  slide.style.transition = '';
              });
          }
      }
  };

  new Swiper('.photo-slider', Object.assign({}, rakuwazaBase, {
      pagination: { el: '.photo-slider .swiper-pagination', clickable: true },
      navigation: {
          nextEl: '.photo-slider .swiper-button-next',
          prevEl: '.photo-slider .swiper-button-prev',
      },
  }));

  new Swiper('.illust-slider', Object.assign({}, rakuwazaBase, {
      pagination: { el: '.illust-slider .swiper-pagination', clickable: true },
      navigation: {
          nextEl: '.illust-slider .swiper-button-next',
          prevEl: '.illust-slider .swiper-button-prev',
      },
  }));

  // イラストモーダル
  (function() {
      var modal = document.getElementById('illustModal');
      var closeModalBtns = document.querySelectorAll('.modalClose');
      var swiper = null;

      var initSwiper = function() {
          if (swiper) return swiper;
          swiper = new Swiper('#illust-modal-swiper', {
              loop: true,
              navigation: {
                  nextEl: '.illust-next',
                  prevEl: '.illust-prev',
              },
              spaceBetween: 30,
              observer: true,
              observeParents: true,
          });
          return swiper;
      };

      var openModalAt = function(index) {
          modal.classList.add('is-active');
          var s = initSwiper();
          setTimeout(function() {
              s.slideToLoop(index, 0, false);
              s.update();
          }, 0);
          document.body.style.overflow = 'hidden';
      };

      var closeModal = function() {
          var lastIndex = swiper ? swiper.realIndex : 0;

          // まずillust-sliderを該当画像に移動
          var illustSlider = document.querySelector('.illust-slider');
          if (illustSlider && illustSlider.swiper) {
              illustSlider.swiper.slideToLoop(lastIndex, 300, false);
          }

          // 300ms後にPOPUPを閉じる
          setTimeout(function() {
              modal.classList.remove('is-active');
              document.body.style.overflow = '';
          }, 300);
      };

      // イベント委譲でcloneスライドを除外
      document.querySelector('.illust-slider').addEventListener('click', function(e) {
          var btn = e.target.closest('.modalOpen');
          if (!btn) return;
          if (btn.closest('.swiper-slide-duplicate')) return;
          var modalIndex = parseInt(btn.getAttribute('data-modal'), 10) - 1;
          openModalAt(modalIndex);
      });

      closeModalBtns.forEach(function(btn) {
          btn.addEventListener('click', closeModal);
      });

      window.addEventListener('keydown', function(e) {
          if (e.key === 'Escape' && modal.classList.contains('is-active')) {
              closeModal();
          }
      });
  })();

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

// youtube POPUP
// ポップアップ開く
$(document).on('click', '.js-yt-open', function(e) {
    e.preventDefault();
    const videoId = $(this).data('youtube-id');
    $('#ytIframe').attr('src', `https://www.youtube.com/embed/${videoId}?autoplay=1`);
    $('#ytModal').addClass('is-open');
});

// ポップアップ閉じる（×ボタン・オーバーレイ共通）
$(document).on('click', '.js-yt-close', function() {
    $('#ytModal').removeClass('is-open');
    $('#ytIframe').attr('src', ''); // 動画停止
});