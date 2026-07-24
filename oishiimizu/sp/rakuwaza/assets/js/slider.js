
$(window).on('load', function() {
    // loader-bgが存在する場合は非表示にする
    $('#loader-bg').hide();
    $('#loader').hide();

    new Swiper('.photo-slider', {
        centeredSlides: true,
        slidesPerView: 'auto',
        loop: true,
        speed: 600,
        // breakpoints: {
        //     1500: {
        //     slidesPerView: 4,
        //     }
        // },
        pagination: {
            el: '.photo-slider .swiper-pagination',
            clickable: true,
        },
        navigation: {
            nextEl: '.photo-slider .swiper-button-next',
            prevEl: '.photo-slider .swiper-button-prev',
        },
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
    });

    new Swiper('.photo-slider-old', {
        centeredSlides: true,
        slidesPerView: 'auto',
        loop: true,
        speed: 600,
        pagination: {
            el: '.photo-slider-old .swiper-pagination',
            clickable: true,
        },
        navigation: {
            nextEl: '.photo-slider-old .swiper-button-next',
            prevEl: '.photo-slider-old .swiper-button-prev',
        },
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
    });
});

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