(function () {
	'use strict';

	// 1. Sticky Header Scroll Class
	var header = document.getElementById('sds-header');
	if (header) {
		var onScroll = function () {
			if (window.scrollY > 24) {
				header.classList.add('is-scrolled');
			} else {
				header.classList.remove('is-scrolled');
			}
		};
		window.addEventListener('scroll', onScroll, { passive: true });
		onScroll();
	}

	// 2. Swiper Carousels (Equipment & Testimonials)
	if (typeof Swiper !== 'undefined') {
		var equipEl = document.querySelector('.sds-equipment-swiper');
		if (equipEl) {
			new Swiper(equipEl, {
				slidesPerView: 1,
				spaceBetween: 20,
				grabCursor: true,
				navigation: {
					nextEl: '.sds-equip-next',
					prevEl: '.sds-equip-prev'
				},
				pagination: {
					el: '.sds-equip-pagination',
					clickable: true
				},
				breakpoints: {
					640: { slidesPerView: 2, spaceBetween: 20 },
					1024: { slidesPerView: 3, spaceBetween: 24 }
				}
			});
		}

		var testEl = document.querySelector('.sds-testimonials-swiper');
		if (testEl) {
			var testSwiper = new Swiper(testEl, {
				slidesPerView: 1,
				spaceBetween: 20,
				grabCursor: true,
				autoplay: {
					delay: 4500,
					disableOnInteraction: false,
					pauseOnMouseEnter: true
				},
				navigation: {
					nextEl: '.sds-test-next',
					prevEl: '.sds-test-prev'
				},
				pagination: {
					el: '.sds-test-pagination',
					clickable: true
				},
				breakpoints: {
					640: { slidesPerView: 2, spaceBetween: 20 },
					1024: { slidesPerView: 3, spaceBetween: 24 }
				}
			});

			var toggleBtn = document.querySelector('.sds-autoplay-toggle');
			if (toggleBtn && testSwiper.autoplay) {
				toggleBtn.addEventListener('click', function () {
					if (testSwiper.autoplay.running) {
						testSwiper.autoplay.stop();
						toggleBtn.textContent = 'Play';
						toggleBtn.setAttribute('aria-pressed', 'true');
					} else {
						testSwiper.autoplay.start();
						toggleBtn.textContent = 'Pause';
						toggleBtn.setAttribute('aria-pressed', 'false');
					}
				});
			}
		}
	}

	// 3. Quotation Form Interactive Field Validation
	document.querySelectorAll('.sds-quote-form').forEach(function (form) {
		var inputs = form.querySelectorAll('input[required], select[required], textarea[required]');
		inputs.forEach(function (field) {
			field.addEventListener('blur', function () {
				if (!field.checkValidity()) {
					field.classList.add('is-invalid');
				} else {
					field.classList.remove('is-invalid');
				}
			});
			field.addEventListener('input', function () {
				if (field.checkValidity()) {
					field.classList.remove('is-invalid');
				}
			});
		});

		form.addEventListener('submit', function () {
			inputs.forEach(function (field) {
				if (!field.checkValidity()) {
					field.classList.add('is-invalid');
				}
			});
		});
	});
})();
