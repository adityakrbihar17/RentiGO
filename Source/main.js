function searchVehicles() {

            let category = document.getElementById("category").value;

            let cards = document.querySelectorAll(".car-card");

            cards.forEach(function(card) {

                if (category === "all" ||
                    card.getAttribute("data-category") === category) {

                    card.style.display = "block";

                } else {

                    card.style.display = "none";

                }

            });

        }
function bookVehicle(vehicleName, price) {

    localStorage.setItem("vehicleName", vehicleName);
    localStorage.setItem("vehiclePrice", price);

    window.location.href = "book.html";
}

window.onload = function() {

    let name = localStorage.getItem("vehicleName");
    let price = localStorage.getItem("vehiclePrice");

    document.getElementById("vehicleName").value = name;
    document.getElementById("vehiclePrice").value = "₹" + price;

};