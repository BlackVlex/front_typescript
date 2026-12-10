export const ALLOWED_CATEGORIES = ["computers", "phones", "accessories"];

export const products = [
  {
    id: 1,
    name: "Ноутбук",
    price: 85000,
    category: "computers",
    inStock: true,
  },
  {
    id: 2,
    name: "Монитор",
    price: 32000,
    category: "computers",
    inStock: true,
  },
  {
    id: 3,
    name: "Смартфон",
    price: 65000,
    category: "phones",
    inStock: false,
  },
  {
    id: 4,
    name: "Наушники",
    price: 7500,
    category: "accessories",
    inStock: true,
  },
  {
    id: 5,
    name: "Беспроводная мышь",
    price: 3500,
    category: "accessories",
    inStock: false,
  },
];

let nextId = 6;

export function generateNextId() {
  const id = nextId;
  nextId += 1;
  return id;
}
