import { describe, expect, it } from "vitest";
import { PRODUCTS, STORE, discount, productMsg, waLink } from "@/data/store";

describe("MD Petshop published store data", () => {
  it("uses the customer-provided WhatsApp number", () => {
    expect(waLink("Hola")).toBe("https://wa.me/543476302602?text=Hola");
  });

  it("uses the published San Lorenzo address", () => {
    expect(STORE.address).toBe("Av. San Martín 565, San Lorenzo, Santa Fe");
  });

  it("uses the published delivery minimum of $30.000", () => {
    expect(STORE.deliveryMinimum).toBe(30000);
  });

  it.each([
    ["agility-urinario", 83500],
    ["old-prince-equilibrium-urinario", 90000],
    ["old-prince-premium-cachorros", 55500],
    ["old-prince-premium-adultos-cordero", 75500],
    ["old-prince-premium-adultos", 65500],
    ["old-prince-equilibrium-adultos", 78900],
    ["pro-plan-esterilizados", 23500],
    ["excellent-adultos", 100500],
    ["excellent-mantenimiento", 76700],
    ["dog-chow-pequenos", 73900],
    ["dog-chow-grandes", 69900],
    ["perfume", 18500],
    ["pouch-felix-megamix", 1400],
    ["pouch-felix-sabor-pollo", 1400],
    ["pouch-felix-sabor-pescado-blanco", 1400],
    ["pouch-felix-sabor-salmon", 1400],
    ["pouch-felix-sabor-atun", 1400],
  ])("uses the published price for %s", (id, price) => {
    expect(PRODUCTS.find((product) => product.id === id)?.price).toBe(price);
  });

  it.each([
    "pouch-felix-megamix",
    "pouch-felix-sabor-pollo",
    "pouch-felix-sabor-pescado-blanco",
    "pouch-felix-sabor-salmon",
    "pouch-felix-sabor-atun",
  ])("uses the customer-confirmed 85 g format for %s", (id) => {
    expect(PRODUCTS.find((product) => product.id === id)?.format).toBe("Pouch 85 g");
  });

  it("publishes the Fancy Feast Supremo bacalao pouch at 1500 with its 75 g format", () => {
    const product = PRODUCTS.find((item) => item.id === "pouch-fancy-feast-supremo-sabor-bacalao");
    if (!product) throw new Error("Missing product: pouch-fancy-feast-supremo-sabor-bacalao");
    expect(product.price).toBe(1500);
    expect(product.format).toBe("Pouch 75 g");
    expect(productMsg(product)).toContain("Pouch 75 g");
  });

  it.each([
    ["pouch-cat-chow-gatitos-sabor-pollo"],
    ["pouch-cat-chow-esterilizados-sabor-pescado"],
    ["pouch-cat-chow-sabor-pollo"],
    ["pouch-cat-chow-sabor-pescado"],
  ])("uses the published price and 85 g format for %s", (id) => {
    const product = PRODUCTS.find((item) => item.id === id);
    expect(product?.price).toBe(1500);
    expect(product?.format).toBe("Pouch 85 g");
  });

  it.each([
    ["pouch-pro-plan-pollo-en-salsa", 2800, "Pouch 100 g"],
    ["pouch-pro-plan-sabor-pollo", 2900, "Pouch 85 g"],
    ["pouch-pro-plan-esterilizados-sabor-pollo", 2900, "Pouch 85 g"],
    ["pouch-pro-plan-gatitos-sabor-pollo", 2900, "Pouch 85 g"],
  ])("uses the published price and format for %s", (id, price, format) => {
    const product = PRODUCTS.find((item) => item.id === id);
    expect(product?.price).toBe(price);
    expect(product?.format).toBe(format);
  });

  it.each([
    ["purina-dentalife-perro-mediano", 4200, "Perros", "Golosinas", "Snack dental 119 g"],
    ["lata-dogpro-senior-sabor-carne", 5200, "Perros", "Alimento húmedo", "Lata 340 g"],
    ["lata-catpro-sabor-carne", 5200, "Gatos", "Alimento húmedo", "Lata 340 g"],
    ["lata-catpro-sabor-pescado", 5200, "Gatos", "Alimento húmedo", "Lata 340 g"],
  ])("imports the published price, stock and presentation for %s", (id, price, pet, category, format) => {
    const product = PRODUCTS.find((item) => item.id === id);
    expect(product).toBeDefined();
    if (!product) throw new Error(`Missing product: ${id}`);
    expect(product.price).toBe(price);
    expect(product.stock).toBe("ok");
    expect(product.pet).toBe(pet);
    expect(product.category).toBe(category);
    expect(product.format).toBe(format);
    expect(productMsg(product)).toContain(format);
  });

  it("marks the two products published as out of stock", () => {
    expect(PRODUCTS.filter((product) => product.stock === "out").map((product) => product.id)).toEqual([
      "old-prince-equilibrium-urinario",
      "old-prince-premium-adultos-cordero",
    ]);
  });

  it.each([
    ["pro-plan-esterilizados", 26800, 12],
    ["excellent-adultos", 107900, 6],
    ["excellent-mantenimiento", 82300, 6],
    ["dog-chow-pequenos", 76200, 3],
    ["dog-chow-grandes", 72200, 3],
    ["perfume", 21500, 13],
  ])("matches the published discount for %s", (id, previousPrice, percentage) => {
    const product = PRODUCTS.find((item) => item.id === id)!;
    expect(product.previousPrice).toBe(previousPrice);
    expect(discount(product)).toBe(percentage);
  });

  it("includes the product name, presentation and price in the WhatsApp message", () => {
    const product = PRODUCTS.find((item) => item.id === "pro-plan-esterilizados")!;
    const message = productMsg(product);
    expect(message).toContain("Pro Plan Esterilizados");
    expect(message).toContain("1 kg");
    expect(message).toContain("23.500");
  });

  it("shows both published presentations and prices for the DogPro adulto can", () => {
    const product = PRODUCTS.find((item) => item.id === "lata-dogpro-sabor-carne")!;
    expect(product.format).toBe("Lata 90 g o 340 g");
    expect(product.presentations?.map((s) => [s.label, s.price])).toEqual([
      ["Lata 90 g", 1900],
      ["Lata 340 g", 5200],
    ]);
    expect(product.presentations?.[0]?.image).toBeTruthy();
    const message = productMsg(product);
    expect(message).toContain("Lata 90 g a $ 1.900");
    expect(message).toContain("Lata 340 g a $ 5.200");
  });
  it("lists both published Dr. Cossia Greenline bags and bite sizes", () => {
    const product = PRODUCTS.find((item) => item.id === "dr-cossia-greenline")!;
    expect(product.presentations?.map((s) => [s.label, s.price])).toEqual([
      ["Bolsa 3 kg", 20900],
      ["Bolsa 17 kg", 76900],
    ]);
    expect(product.options).toEqual(["Mordida pequeña", "Mordida grande"]);
    expect(productMsg(product)).toContain("Bolsa 17 kg a $ 76.900");
  });
});
