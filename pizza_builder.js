// pizza_builder.js

// ----------------------------
// PIZZA CLASS (Product)
// ----------------------------
class Pizza {
  constructor(size, cheese, pepperoni, mushrooms) {
    this.size = size;
    this.cheese = cheese;
    this.pepperoni = pepperoni;
    this.mushrooms = mushrooms;
  }

  getDetails() {
    return `
Pizza Details:
- Size: ${this.size}
- Cheese: ${this.cheese ? "Yes" : "No"}
- Pepperoni: ${this.pepperoni ? "Yes" : "No"}
- Mushrooms: ${this.mushrooms ? "Yes" : "No"}
`;
  }
}

// ----------------------------
// BUILDER CLASS
// ----------------------------
class PizzaBuilder {
  constructor() {
    // default pizza values
    this.size = "small";
    this.cheese = false;
    this.pepperoni = false;
    this.mushrooms = false;
  }

  setSize(size) {
    this.size = size;
    return this; // enables method chaining
  }

  addCheese(isAdded = true) {
    this.cheese = isAdded;
    return this;
  }

  addPepperoni(isAdded = true) {
    this.pepperoni = isAdded;
    return this;
  }

  addMushrooms(isAdded = true) {
    this.mushrooms = isAdded;
    return this;
  }

  build() {
    return new Pizza(
      this.size,
      this.cheese,
      this.pepperoni,
      this.mushrooms
    );
  }
}

// ----------------------------
// MAIN FUNCTION (DEMO)
// ----------------------------
function main() {
  const myPizza = new PizzaBuilder()
    .setSize("large")
    .addCheese(true)
    .addMushrooms(true)
    .build();

  console.log(myPizza.getDetails());
}

main();
