const desktopFilterButton = document.querySelector(".desktop-filter");
const filterSection = document.querySelector(".filter-section");



function toggleFilters() {
 filterSection.classList.toggle("is-open");
}

desktopFilterButton.addEventListener("click", toggleFilters);


