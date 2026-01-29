export function initCarousel() {
	const prevButton = document.getElementById("prev");
	const nextButton = document.getElementById("next");

	const itens = document.querySelectorAll(".item");
	const dots = document.querySelectorAll(".dot");
	const numberIndicator = document.querySelector(".numbers");

	let activeIndex = 0;
	const totalItems = itens.length;
	let timer;

	function update(direction) {
		document.querySelector(".item.active")?.classList.remove("active");
		document.querySelector(".dot.active")?.classList.remove("active");

		if (direction > 0) {
			activeIndex = (activeIndex + 1) % totalItems;
		} else if (direction < 0) {
			activeIndex = (activeIndex - 1 + totalItems) % totalItems;
		}

		itens[activeIndex].classList.add("active");
		dots[activeIndex].classList.add("active");

		numberIndicator.textContent = String(activeIndex + 1).padStart(2, "0");
	}

	timer = setInterval(() => {
		update(1);
	}, 5000);

	prevButton?.addEventListener("click", () => update(-1));
	nextButton?.addEventListener("click", () => update(1));
}
