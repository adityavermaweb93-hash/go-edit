(function () {
	'use strict';

	// 1. Category Filters (Equipment & Gallery)
	document.querySelectorAll('[data-sds-filter-group]').forEach(function (group) {
		var buttons = group.querySelectorAll('.sds-filter-btn');
		var items = group.querySelectorAll('[data-category]');

		buttons.forEach(function (btn) {
			btn.addEventListener('click', function () {
				var filter = btn.getAttribute('data-filter');
				buttons.forEach(function (b) { b.classList.remove('is-active'); });
				btn.classList.add('is-active');

				items.forEach(function (item) {
					var cat = item.getAttribute('data-category');
					item.style.display = (filter === 'all' || cat === filter) ? '' : 'none';
				});

				var swiperEl = group.querySelector('.swiper');
				if (swiperEl && swiperEl.swiper) {
					swiperEl.swiper.update();
					swiperEl.swiper.slideTo(0);
				}
			});
		});
	});

	// 2. Gallery Lightbox
	var lightbox = document.getElementById('sds-lightbox');
	if (lightbox) {
		var lbImg = document.getElementById('sds-lightbox-img');
		var lbCaption = document.getElementById('sds-lightbox-caption');
		var triggers = Array.prototype.slice.call(document.querySelectorAll('.sds-gallery-trigger'));
		var currentIndex = 0;

		function openLightbox(idx) {
			if (!triggers.length) return;
			currentIndex = (idx + triggers.length) % triggers.length;
			var t = triggers[currentIndex];
			lbImg.src = t.getAttribute('data-lightbox-src');
			lbImg.alt = t.getAttribute('data-lightbox-caption') || '';
			lbCaption.textContent = t.getAttribute('data-lightbox-caption') || '';
			lightbox.hidden = false;
			document.body.style.overflow = 'hidden';
		}

		function closeLightbox() {
			lightbox.hidden = true;
			lbImg.src = '';
			document.body.style.overflow = '';
		}

		triggers.forEach(function (t, i) {
			t.addEventListener('click', function () {
				openLightbox(i);
			});
		});

		lightbox.querySelector('.sds-lightbox__close').addEventListener('click', closeLightbox);
		lightbox.querySelector('.sds-lightbox__prev').addEventListener('click', function () {
			openLightbox(currentIndex - 1);
		});
		lightbox.querySelector('.sds-lightbox__next').addEventListener('click', function () {
			openLightbox(currentIndex + 1);
		});

		lightbox.addEventListener('click', function (e) {
			if (e.target === lightbox) closeLightbox();
		});

		document.addEventListener('keydown', function (e) {
			if (lightbox.hidden) return;
			if (e.key === 'Escape') closeLightbox();
			if (e.key === 'ArrowLeft') openLightbox(currentIndex - 1);
			if (e.key === 'ArrowRight') openLightbox(currentIndex + 1);
		});
	}

	// 3. FAQ Accordion
	document.querySelectorAll('.sds-faq-question').forEach(function (btn) {
		btn.addEventListener('click', function () {
			var expanded = btn.getAttribute('aria-expanded') === 'true';
			var answer = btn.nextElementSibling;
			btn.setAttribute('aria-expanded', expanded ? 'false' : 'true');
			if (answer) {
				answer.hidden = expanded;
			}
		});
	});

	// 4. Prefill Equipment / Service into Quotation Form
	document.querySelectorAll('.sds-prefill-quote').forEach(function (link) {
		link.addEventListener('click', function () {
			var equip = link.getAttribute('data-equipment');
			var svc = link.getAttribute('data-service');
			var equipInput = document.getElementById('sds_equipment');
			var svcSelect = document.getElementById('sds_service');

			if (equip && equipInput) {
				equipInput.value = equip;
			}
			if (svc && svcSelect) {
				for (var i = 0; i < svcSelect.options.length; i++) {
					if (svcSelect.options[i].value.toLowerCase().indexOf(svc.toLowerCase()) !== -1) {
						svcSelect.selectedIndex = i;
						break;
					}
				}
			}
		});
	});

	// 5. AJAX Quote Form Submission
	document.querySelectorAll('.sds-quote-form').forEach(function (form) {
		form.addEventListener('submit', function (e) {
			if (typeof sdsCoreAjax === 'undefined') return;
			e.preventDefault();

			var feedback = form.querySelector('.sds-form-feedback');
			var submitBtn = form.querySelector('button[type="submit"]');
			var originalText = submitBtn.textContent;

			submitBtn.disabled = true;
			submitBtn.textContent = 'Sending...';
			feedback.className = 'sds-form-feedback';
			feedback.textContent = '';

			var formData = new FormData(form);
			formData.set('action', 'sds_submit_quote');

			fetch(sdsCoreAjax.ajaxUrl, {
				method: 'POST',
				body: formData,
				credentials: 'same-origin'
			})
				.then(function (res) { return res.json(); })
				.then(function (data) {
					if (data.success) {
						feedback.className = 'sds-form-feedback is-success';
						feedback.textContent = data.data.message;
						form.reset();
					} else {
						feedback.className = 'sds-form-feedback is-error';
						feedback.textContent = (data.data && data.data.message) ? data.data.message : 'Please check all required fields.';
					}
				})
				.catch(function () {
					feedback.className = 'sds-form-feedback is-error';
					feedback.textContent = 'Network error. Please call +91 7607318849 or try again.';
				})
				.finally(function () {
					submitBtn.disabled = false;
					submitBtn.textContent = originalText;
				});
		});
	});
})();
