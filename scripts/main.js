(() => {
		const navToggle = document.querySelector(".nav-toggle");
		const navLinks = document.querySelector(".nav-links");
		if (navToggle && navLinks) {
			const closeMenu = () => {
				navToggle.setAttribute("aria-expanded", "false");
				navToggle.setAttribute("aria-label", "Open navigation menu");
				navLinks.classList.remove("is-open");
			};
			navToggle.addEventListener("click", () => {
				const isOpen = navToggle.getAttribute("aria-expanded") === "true";
				navToggle.setAttribute("aria-expanded", String(!isOpen));
				navToggle.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
				navLinks.classList.toggle("is-open", !isOpen);
			});
			navLinks.addEventListener("click", event => {
				if (event.target.closest("a")) closeMenu();
			});
			document.addEventListener("keydown", event => {
				if (event.key === "Escape") {
					closeMenu();
					navToggle.focus();
				}
			});
			window.addEventListener("resize", () => {
				if (window.matchMedia("(min-width: 761px)").matches) closeMenu();
			});
		}

		const slider = document.querySelector(".bundle-slider");
		const track = slider?.querySelector(".bundle-slider-track");
		if (slider && track) {
			const slides = Array.from(track.children);
			track.prepend(slides[slides.length - 1].cloneNode(true));
			track.append(slides[0].cloneNode(true));
			let currentSlide = 1;
			let timer;
			const showSlide = (index, animate = true) => {
				track.style.transition = animate ? "transform .55s ease" : "none";
				Array.from(track.children).forEach((slide, slideIndex) => {
					slide.style.opacity = slideIndex === index ? "1" : ".35";
				});
				const slide = track.children[index];
				track.style.transform = `translateX(-${slide.offsetLeft}px)`;
			};
			const nextSlide = () => {
				currentSlide++;
				showSlide(currentSlide);
				if (currentSlide === slides.length + 1) {
					window.setTimeout(() => {
						currentSlide = 1;
						showSlide(currentSlide, false);
					}, 560);
				}
			};
			const previousSlide = () => {
				currentSlide--;
				showSlide(currentSlide);
				if (currentSlide === 0) {
					window.setTimeout(() => {
						currentSlide = slides.length;
						showSlide(currentSlide, false);
					}, 560);
				}
			};
			const startAutoplay = () => {
				window.clearInterval(timer);
				timer = window.setInterval(nextSlide, 3500);
			};
			showSlide(currentSlide, false);
			slider.querySelector(".bundle-slider-arrow-prev").addEventListener("click", () => { previousSlide(); startAutoplay(); });
			slider.querySelector(".bundle-slider-arrow-next").addEventListener("click", () => { nextSlide(); startAutoplay(); });
			slider.addEventListener("mouseenter", () => window.clearInterval(timer));
			slider.addEventListener("mouseleave", startAutoplay);
			window.addEventListener("resize", () => showSlide(currentSlide, false));
			startAutoplay();
		}

		const heroSlider = document.querySelector(".hero-image-slider");
		if (heroSlider) {
			const slides = [...heroSlider.querySelectorAll(".hero-image-slide")];
			const dots = [...heroSlider.querySelectorAll(".hero-image-dots button")];
			let active = 0;
			const show = (index) => {
				active = (index + slides.length) % slides.length;
				slides.forEach((slide, i) => slide.classList.toggle("is-active", i === active));
				dots.forEach((dot, i) => dot.setAttribute("aria-current", String(i === active)));
			};
			dots.forEach((dot, i) => dot.addEventListener("click", () => show(i)));
			window.setInterval(() => show(active + 1), 5000);
		}

		const floatingBuyNow = document.querySelector(".floating-buy-now");
		const bundleSection = document.querySelector("#bundle");
		if (floatingBuyNow && bundleSection && "IntersectionObserver" in window) {
			const bundleObserver = new IntersectionObserver(([entry]) => {
				floatingBuyNow.classList.toggle("is-hidden", entry.isIntersecting);
			});
			bundleObserver.observe(bundleSection);
		}

		const snowfall = document.querySelector(".snowfall");
		const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		if (!snowfall || prefersReducedMotion) return;

		const snowflakeShapes = ["❄", "❅", "❆"];
		const flakeCount = 32;
		for (let i = 0; i < flakeCount; i++) {
			const flake = document.createElement("span");
			const duration = 18 + Math.random() * 18;
			flake.textContent = snowflakeShapes[Math.floor(Math.random() * snowflakeShapes.length)];
			flake.style.left = `${Math.random() * 100}%`;
			flake.style.fontSize = `${0.7 + Math.random() * 0.9}rem`;
			flake.style.opacity = `${0.25 + Math.random() * 0.35}`;
			flake.style.animationDuration = `${duration}s`;
			flake.style.animationDelay = `${-Math.random() * duration}s`;
			flake.style.setProperty("--drift", `${Math.round(Math.random() * 120 - 60)}px`);
			snowfall.append(flake);
		}
	})();