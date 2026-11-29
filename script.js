
function searchDestinations() {

    // Get the search input
    const searchValue = document
        .getElementById("destination")
        .value.toLowerCase()
        .trim();

    // Get selected rating
    const selectedRating = document
        .getElementById("rating")
        .value;

    // Get all destination cards
    const cards = document.querySelectorAll(".destination-card");

    let found = 0;

    // Loop through destination cards
    cards.forEach(function(card) {

        const destinationName = card.dataset.name.toLowerCase();

        const destinationRating = Number(card.dataset.rating);

        // Check destination name and rating
        const matchesName =
            destinationName.includes(searchValue);

        const matchesRating =
            selectedRating === "all" ||
            destinationRating >= Number(selectedRating);

        if (matchesName && matchesRating) {

            card.style.display = "block";
            found++;

        } else {

            card.style.display = "none";

        }

    });

    // Display search result
    if (found === 0) {
        alert("No destinations found. Try another search!");
    }

}
