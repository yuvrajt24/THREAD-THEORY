let shoppingBag = [];

function addToBag(productName) {
  shoppingBag.push(productName);

  alert(
    productName + " has been added to your shopping bag!\n\n" +
    "Total items in bag: " + shoppingBag.length
  );
}

console.log("Welcome to THREAD THEORY!");
console.log("Fashion Without Boundaries.");
