// Header BG-COLOR changeing after scroll to bottom (for specific pages where .__restHeaderBGcolor is set)
document.addEventListener("DOMContentLoaded", function () {
	var navbar = document.querySelector(".navbar");

	// Check if the __restHeaderBGcolor class is present
	if (navbar.classList.contains("__restHeaderBGcolor")) {
		navbar.style.transition = "background-color 0.5s"; // Add transition effect

		window.addEventListener("scroll", function () {
			var scrollPercentage = window.scrollY / (document.documentElement.scrollHeight - window.innerHeight);

			if (scrollPercentage > 0.01) {
				navbar.classList.add("__restHeaderWhiteBGcolor");
				navbar.classList.remove("__restHeaderBGcolor");
			} else {
				navbar.classList.add("__restHeaderBGcolor");
				navbar.classList.remove("__restHeaderWhiteBGcolor");
			}
		});
	}
});

// Select multiple sizes of product details page
function toggleSelection(element) {
	element.classList.toggle("selected");
}

// Close the dropdown when the user clicks outside of it
window.onclick = function (event) {
	if (!event.target.matches(".filter-button") && !event.target.matches(".apply-button") && !event.target.matches(".filter-dropdown")) {
		closeAllDropdowns();
	}
};

//Product details images show in big ratio
document.addEventListener("DOMContentLoaded", function () {
	// Variables for popup and images
	let currentIndex = 0;
	const images = document.querySelectorAll(".product__details__images img");
	const popup = document.getElementById("popup");
	const popupImage = document.getElementById("popup-image");
	const closeBtn = document.querySelector(".close");
	const prevBtn = document.querySelector(".prev");
	const nextBtn = document.querySelector(".next");

	// Function to initialize event listeners
	function init() {
		images.forEach((img, index) => {
			img.addEventListener("click", () => {
				currentIndex = index;
				openPopup(img.src);
			});
		});

		closeBtn.addEventListener("click", closePopup);
		prevBtn.addEventListener("click", () => changeImage(-1));
		nextBtn.addEventListener("click", () => changeImage(1));

		// Close the popup when clicking outside the image
		window.addEventListener("click", (event) => {
			if (event.target == popup) {
				closePopup();
			}
		});
	}

	// Function to open the popup
	function openPopup(src) {
		popup.style.display = "flex";
		popupImage.src = src;
	}

	// Function to close the popup
	function closePopup() {
		popup.style.display = "none";
	}

	// Function to change the image
	function changeImage(direction) {
		currentIndex += direction;
		if (currentIndex < 0) {
			currentIndex = images.length - 1;
		} else if (currentIndex >= images.length) {
			currentIndex = 0;
		}
		popupImage.src = images[currentIndex].src;
	}

	// Initialize all event listeners
	init();
});

// Custom Design Measurements Storing Script
document.addEventListener("DOMContentLoaded", function () {
	// Elements and variables
	const progress = document.querySelector(".progress span");
	const steps = document.querySelectorAll(".step");
	const btnNext = document.querySelector(".btn-next");
	const btnPrev = document.querySelector(".btn-prev");
	const errorContainer = document.querySelector(".error-container");
	const inputFields = document.querySelectorAll(".step-input");

	let step = 1;
	const countSteps = steps.length;

	// Functions
	function updateButtons() {
		btnPrev.classList.toggle("disabled", step === 1);
		btnPrev.disabled = step === 1;

		btnNext.classList.toggle("disabled", step === countSteps || !checkCurrentInput());
		btnNext.disabled = step === countSteps || !checkCurrentInput();
	}

	function updateProgress() {
		const widthProgress = ((step - 1) / (countSteps - 1)) * 100;
		progress.style.width = `${widthProgress}%`;
	}

	function checkCurrentInput() {
		const currentInput = steps[step - 1].querySelector(".step-input");
		return currentInput && currentInput.value.trim() !== "";
	}

	function displayError(message) {
		errorContainer.textContent = message;
		errorContainer.style.color = "red"; // Optional: Change color to red
	}

	function clearErrors() {
		errorContainer.textContent = "";
	}

	function goToStep(newStep) {
		steps[step - 1].classList.remove("active");
		steps[step - 1].querySelector(".step-input").disabled = true;

		step = newStep;

		steps[step - 1].classList.add("active");
		const newInput = steps[step - 1].querySelector(".step-input");
		newInput.disabled = false;
		newInput.focus();

		updateProgress();
		updateButtons();
	}

	// Event Listeners
	btnNext.addEventListener("click", () => {
		clearErrors();
		if (checkCurrentInput()) {
			goToStep(step + 1);
		} else {
			displayError(`Step ${step} is required`);
		}
	});

	btnPrev.addEventListener("click", () => {
		clearErrors();
		if (step > 1) {
			goToStep(step - 1);
		}
	});

	inputFields.forEach((input, index) => {
		input.addEventListener("input", () => {
			if (index === step - 1 && checkCurrentInput()) {
				btnNext.classList.remove("disabled");
				btnNext.removeAttribute("disabled");
			} else {
				btnNext.classList.add("disabled");
				btnNext.setAttribute("disabled", "disabled");
			}
			updateButtons(); // Update button text on input change
		});
	});

	// Initial state
	updateProgress();
	updateButtons();
});

// JavaScript for Show/Hide & Pagination of Customers
document.addEventListener("DOMContentLoaded", function () {
	let totalPrice = 0;
	const sections = ["style", "model", "construction", "leather", "sole", "size", "extra"];
	let currentStep = 0;
	let allSectionsSelected = false;
	let selectedOptions = {};

	sections.forEach((section, index) => {
		const sectionElement = document.getElementById(`${section}-section`);
		const options = document.getElementById(`${section}-options`);

		sectionElement.querySelector(".section-title").addEventListener("click", function () {
			if (currentStep === index || allSectionsSelected) {
				const icon = this.querySelector(".toggle-icon");
				if (sectionElement.classList.contains("closed")) {
					sectionElement.classList.remove("closed");
					icon.textContent = "-";
				} else {
					sectionElement.classList.add("closed");
					icon.textContent = "+";
				}
			}
		});

		if (index > 0) {
			sectionElement.classList.add("closed");
		}

		if (options) {
			options.addEventListener("click", function (event) {
				if (currentStep === index || allSectionsSelected) {
					if (event.target.closest(".option")) {
						const selectedOption = event.target.closest(".option");
						const value = selectedOption.getAttribute("data-value");
						const price = parseFloat(selectedOption.getAttribute("data-price")) || 0;

						updateSummary(section, `${section.charAt(0).toUpperCase() + section.slice(1)}: ${value}`, price);

						if (!selectedOption.classList.contains("selected")) {
							document.querySelectorAll(`#${section}-options .option`).forEach((option) => {
								option.classList.remove("selected");
							});
							selectedOption.classList.add("selected");
							selectedOptions[section] = { value, price };
						} else {
							delete selectedOptions[section];
						}

						sectionElement.classList.add("closed");
						sectionElement.querySelector(".toggle-icon").textContent = "+";

						currentStep++;
						if (currentStep < sections.length) {
							const nextSection = document.getElementById(`${sections[currentStep]}-section`);
							nextSection.classList.remove("closed");
							nextSection.querySelector(".toggle-icon").textContent = "-";
						} else {
							allSectionsSelected = true;
						}
					}
				}
			});
		}
	});

	function updateSummary(section, text, price) {
		const summaryList = document.getElementById("selected-options");
		const existingItem = summaryList.querySelector(`li[data-section="${section}"]`);
		if (existingItem) {
			totalPrice -= parseFloat(existingItem.getAttribute("data-price")) || 0;
			existingItem.innerHTML = text; // Update the summary text without price
			existingItem.setAttribute("data-price", price.toFixed(2));
		} else {
			const listItem = document.createElement("li");
			listItem.setAttribute("data-section", section);
			listItem.innerHTML = text; // Update the summary text without price
			listItem.setAttribute("data-price", price.toFixed(2));
			summaryList.appendChild(listItem);
		}

		totalPrice += price;
		document.getElementById("total-price").innerText = `€${totalPrice.toFixed(2)}`;
	}

	// Allow editing selected options
	document.getElementById("selected-options").addEventListener("click", function (event) {
		const listItem = event.target.closest("li");
		if (listItem) {
			const section = listItem.getAttribute("data-section");
			const currentOption = selectedOptions[section];
			if (currentOption) {
				const optionsContainer = document.getElementById(`${section}-options`);
				const selectedOption = optionsContainer.querySelector(`.option[data-value="${currentOption.value}"]`);
				if (selectedOption) {
					selectedOption.classList.remove("selected");
				}
			}
			delete selectedOptions[section];
			listItem.remove();
			totalPrice -= parseFloat(listItem.getAttribute("data-price")) || 0;
			document.getElementById("total-price").innerText = `€${totalPrice.toFixed(2)}`;
		}
	});
});
