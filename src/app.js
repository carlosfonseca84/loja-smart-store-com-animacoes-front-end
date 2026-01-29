import { initHome } from "./pages/home.js";

document.addEventListener("DOMContentLoaded", () => {
	const page = document.body.dataset.page;

	if (page === "home") {
		initHome();
	}
});
