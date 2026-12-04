(function () {
	'use strict';

	if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
		return;
	}

	gsap.registerPlugin(ScrollTrigger);

	var mm = gsap.matchMedia();

	mm.add('(prefers-reduced-motion: no-preference)', function () {
		var isMobile = window.matchMedia('(max-width: 767px)').matches;

		// 1. Hero Entrance Timeline
		var heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });

		if (document.querySelector('.sds-hero__bg')) {
			heroTl.fromTo(
				'.sds-hero__bg',
				{ scale: 1.08 },
				{ scale: 1, duration: 2.6, ease: 'power2.out' },
				0
			);
		}

		if (document.querySelector('.sds-hero__title-main')) {
			heroTl.from(
				'.sds-hero__title-main',
				{ y: 32, opacity: 0, duration: 0.85 },
				0.1
			);
		}

		if (document.querySelector('.sds-hero__title-accent')) {
			heroTl.from(
				'.sds-hero__title-accent',
				{ y: 28, opacity: 0, duration: 0.8 },
				0.28
			);
		}

		if (document.querySelector('.sds-hero__subtitle')) {
			heroTl.from(
				'.sds-hero__subtitle',
				{ y: 18, opacity: 0, duration: 0.6 },
				0.45
			);
		}

		if (document.querySelectorAll('.sds-hero__actions .sds-btn').length) {
			heroTl.from(
				'.sds-hero__actions .sds-btn',
				{ y: 16, opacity: 0, duration: 0.5, stagger: 0.12 },
				0.6
			);
		}

		if (document.querySelector('.sds-scroll-indicator')) {
			heroTl.from(
				'.sds-scroll-indicator',
				{ opacity: 0, y: -8, duration: 0.5 },
				0.85
			);
		}

		// 2. About Section
		if (document.querySelector('#about')) {
			gsap.from('#about .sds-split__media', {
				x: isMobile ? 0 : 40,
				y: isMobile ? 20 : 0,
				opacity: 0,
				duration: 0.8,
				ease: 'power2.out',
				scrollTrigger: { trigger: '#about', start: 'top 80%', once: true }
			});

			gsap.from('#about .sds-section__title, #about .sds-lead, #about .sds-split__actions', {
				y: 22,
				opacity: 0,
				duration: 0.65,
				stagger: 0.12,
				ease: 'power2.out',
				scrollTrigger: { trigger: '#about', start: 'top 80%', once: true }
			});
		}

		// 3. Services Section
		if (document.querySelectorAll('.sds-service-card').length) {
			gsap.from('#services .sds-section__head', {
				y: 20,
				opacity: 0,
				duration: 0.6,
				scrollTrigger: { trigger: '#services', start: 'top 82%', once: true }
			});

			gsap.from('.sds-service-card', {
				y: 28,
				opacity: 0,
				duration: 0.65,
				stagger: 0.12,
				ease: 'power2.out',
				scrollTrigger: { trigger: '.sds-services-grid', start: 'top 82%', once: true }
			});
		}

		// 4. Why Choose Us
		if (document.querySelectorAll('.sds-pillar-card').length) {
			gsap.from('.sds-pillar-card', {
				y: 24,
				opacity: 0,
				duration: 0.55,
				stagger: 0.1,
				ease: 'power2.out',
				scrollTrigger: { trigger: '#why-us', start: 'top 80%', once: true }
			});
		}

		// 5. Equipment Section
		if (document.querySelector('#equipment')) {
			gsap.from('#equipment .sds-equip-card', {
				y: 26,
				opacity: 0,
				duration: 0.6,
				stagger: 0.1,
				ease: 'power2.out',
				scrollTrigger: { trigger: '#equipment', start: 'top 80%', once: true }
			});
		}

		// 6. Projects Section
		if (document.querySelectorAll('.sds-project-card').length) {
			gsap.from('.sds-project-card', {
				y: 28,
				opacity: 0,
				duration: 0.65,
				stagger: 0.1,
				ease: 'power2.out',
				scrollTrigger: { trigger: '.sds-projects-grid', start: 'top 82%', once: true }
			});
		}

		// 7. Animated Statistics Counter (verified numeric values only)
		document.querySelectorAll('.sds-stat-num').forEach(function (el) {
			var raw = el.textContent.trim();
			var match = raw.match(/^(\d+(?:\.\d+)?)(.*)$/);
			if (!match) return;

			var target = parseFloat(match[1]);
			var suffix = match[2] || '';
			var isFloat = match[1].indexOf('.') !== -1;
			var counter = { val: 0 };

			gsap.to(counter, {
				val: target,
				duration: 1.5,
				ease: 'power2.out',
				scrollTrigger: { trigger: el, start: 'top 88%', once: true },
				onUpdate: function () {
					el.textContent = (isFloat ? counter.val.toFixed(1) : Math.round(counter.val)) + suffix;
				}
			});
		});

		// 8. Quote / Contact Form sequential reveal
		if (document.querySelectorAll('.sds-quote-form .sds-form-group').length) {
			gsap.from('.sds-quote-form .sds-form-group', {
				y: 16,
				opacity: 0,
				duration: 0.45,
				stagger: 0.05,
				ease: 'power2.out',
				scrollTrigger: { trigger: '.sds-quote-form', start: 'top 85%', once: true }
			});
		}

		// 9. Floating Contact Buttons subtle entrance
		if (document.querySelector('.sds-floating-actions')) {
			gsap.from('.sds-floating-actions .sds-float-btn', {
				y: 20,
				opacity: 0,
				duration: 0.5,
				stagger: 0.1,
				delay: 0.9,
				ease: 'power2.out'
			});
		}
	});
})();
