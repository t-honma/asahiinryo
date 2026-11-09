$(function () {
	'use strict';

	// ローディング（読み込み完了後に非表示）
	$(window).on('load', function () {
		$('#loader-bg').fadeOut(300);
		$('#loader').hide();
	});

	// sec03 レポートスライダー
	if (document.querySelector('.report .slider.swiper')) {
		new Swiper('.report .slider.swiper', {
			slidesPerView: 1,
			spaceBetween: 0,
			loop: true,
			// autoplay: {
			// 	delay: 4000,
			// 	disableOnInteraction: false,
			// },
			pagination: {
				el: '.swiper-pagination',
				clickable: true,
			},
			navigation: {
				nextEl: '.swiper-button-next',
				prevEl: '.swiper-button-prev',
			},
		});
	}

	// TOPへ戻るボタン
	var $totop = $('#totop');
	var $mainvisual = $('.mainvisual');
	var $brandLink = $('.brand_link');
	var totopDefaultBottom = $totop.length ? $totop.css('bottom') : null;

	if ($totop.length && $mainvisual.length) {
		var mvObserver = new IntersectionObserver(function (entries) {
			entries.forEach(function (entry) {
				if (entry.isIntersecting) {
					$totop.removeClass('is-visible');
				} else {
					$totop.addClass('is-visible');
				}
			});
		}, { threshold: 0 });

		mvObserver.observe($mainvisual[0]);

		$totop.on('click', function (e) {
			e.preventDefault();
			$('html, body').animate({ scrollTop: 0 }, 500, 'swing');
		});
	}

	// .brand_link（フッター）との重なり回避
	if ($totop.length && $brandLink.length) {
		var adjustTotop = function () {
			var brandRect = $brandLink[0].getBoundingClientRect();
			var winH = window.innerHeight;
			var isSP = window.innerWidth <= 768;
			var gap = isSP ? window.innerWidth * 0.05 : 50;

			if (brandRect.top < winH) {
				// .brand_linkが画面内に入ったら、その上に固定
				var offsetFromBottom = winH - brandRect.top + gap;
				$totop.css('bottom', offsetFromBottom + 'px');
			} else {
				$totop.css('bottom', totopDefaultBottom);
			}
		};

		$(window).on('scroll resize', adjustTotop);
		adjustTotop();
	}

});
