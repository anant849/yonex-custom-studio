
const shoeImages = {
  White: "https://i.ibb.co/yncfSTpr/Yonex-White.png",
  Black: "https://i.ibb.co/VZZ1shn/Yonex-Black.png",
  Blue: "https://i.ibb.co/8gP9HxQM/Yonex-Blue.png",
  Red: "https://i.ibb.co/zhHr0NW2/Yonex-Red.png"
};

let selectedColor = "White";

const shoeImage = document.getElementById("shoeImage");
const summaryImage = document.getElementById("summaryImage");
const shoeName = document.getElementById("shoeName");
const customerName = document.getElementById("customerName");

function changeColor(color) {

  if (!shoeImages[color]) return;

  selectedColor = color;

  // Smooth image transition
  shoeImage.style.opacity = "0";
  summaryImage.style.opacity = "0";

  setTimeout(() => {
    shoeImage.src = shoeImages[color];
    summaryImage.src = shoeImages[color];

    shoeImage.style.opacity = "1";
    summaryImage.style.opacity = "1";
  }, 180);

  // Update selected colour
  document.getElementById("summaryColor").textContent = color;

  // Update active colour button
  document.querySelectorAll(".color-option").forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.color === color
    );
  });

}

function previewShoeName() {

  const name = customerName.value.trim();

  const displayName = name || "YOUR NAME";

  // Live shoe preview
  shoeName.textContent = displayName;

  // Live order summary
  document.getElementById("summaryName").textContent =
    displayName;

}

function saveDesign() {

  const name = customerName.value.trim();

  const displayName = name || "No Name";

  alert(
    "YOUR DESIGN HAS BEEN SAVED!\n\n" +
    "Model: Power Cushion 65 Z4\n" +
    "Colour: " + selectedColor + "\n" +
    "Name: " + displayName + "\n" +
    "Price: RM 489.00\n\n" +
    "Thank you for designing with YONEX!"
  );

}

function orderNow() {

  const name = customerName.value.trim();

  const displayName = name || "No Name";

  const confirmation = confirm(
    "REVIEW YOUR CUSTOM ORDER\n\n" +
    "Product: Yonex Power Cushion 65 Z4\n" +
    "Colour: " + selectedColor + "\n" +
    "Name on Shoe: " + displayName + "\n" +
    "Quantity: 1 Pair\n" +
    "Total: RM 489.00\n\n" +
    "Would you like to continue?"
  );

  if (confirmation) {

    alert(
      "DEMO ORDER CONFIRMED!\n\n" +
      "Thank you for choosing YONEX CUSTOM STUDIO.\n\n" +
      "Your design looks great!"
    );

  }

}

// Initial preview
previewShoeName();
changeColor("White");

