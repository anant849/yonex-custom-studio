
const shoeImages = {
  White: "https://i.ibb.co/yncfSTpr/Yonex-White.png",
  Black: "https://i.ibb.co/VZZ1shn/Yonex-Black.png",
  Blue: "https://i.ibb.co/8gP9HxQM/Yonex-Blue.png",
  Red: "https://i.ibb.co/zhHr0NW2/Yonex-Red.png"
};

let selectedColor = "White";

function changeColor(color) {
  const shoe = document.querySelector(".shoe img");

  if (!shoeImages[color]) return;

  shoe.style.opacity = "0";

  setTimeout(() => {
    shoe.src = shoeImages[color];
    shoe.style.opacity = "1";
  }, 150);

  selectedColor = color;
}

function previewShoeName() {
  const name = document.getElementById("customerName").value;

  document.getElementById("shoeName").textContent =
    name.trim() || "YOUR NAME";
}

function saveDesign() {
  const name = document.getElementById("customerName").value.trim();

  alert(
    "YOUR DESIGN IS SAVED!\n\n" +
    "Model: Power Cushion 65 Z4\n" +
    "Colour: " + selectedColor + "\n" +
    "Name: " + (name || "No Name") + "\n" +
    "Price: RM 489.00"
  );
}

function orderNow() {
  const name = document.getElementById("customerName").value.trim();

  const confirmation = confirm(
    "CONFIRM YOUR ORDER?\n\n" +
    "Product: Yonex Power Cushion 65 Z4\n" +
    "Colour: " + selectedColor + "\n" +
    "Name on Shoe: " + (name || "No Name") + "\n" +
    "Price: RM 489.00"
  );

  if (confirmation) {
    alert(
      "ORDER SUCCESSFULLY PLACED!\n\n" +
      "Thank you for choosing YONEX CUSTOM STUDIO!"
    );
  }
}
