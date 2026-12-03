// ============================================================
// 2. Базовые типы
// ============================================================
const shopName: string = "Digital Store";
const year: number = 2026;
const isOnline: boolean = true;

console.log("--- Базовые типы ---");
console.log("Магазин:", shopName);
console.log("Год:", year);
console.log("Онлайн:", isOnline);

let description: string | null;
description = null;
console.log("Описание (пусто):", description);
description = "Лучший магазин электроники";
console.log("Описание:", description);

// Объяснение: тип string | null — это union-тип.
// Он означает, что переменная может хранить либо строку, либо null.
// Это нужно, потому что значение может быть "не задано" (null),
// но когда оно задано — это всегда строка. TypeScript заставляет
// нас явно проверять значение перед использованием.


// ============================================================
// 3. Создание типа товара + 5. Literal и union-типы
// ============================================================
type ProductCategory = "computers" | "phones" | "accessories";

type Product = {
    id: number;
    name: string;
    price: number;
    category: ProductCategory;
    inStock: boolean;
    description?: string; // 4. Необязательное свойство
};

const product1: Product = {
    id: 1,
    name: "Ноутбук",
    price: 85000,
    category: "computers",
    inStock: true,
    description: "Мощный игровой ноутбук"
};

const product2: Product = {
    id: 2,
    name: "Смартфон",
    price: 45000,
    category: "phones",
    inStock: false
    // description отсутствует — это ок, т.к. свойство необязательное
};

const product3: Product = {
    id: 3,
    name: "Наушники",
    price: 7500,
    category: "accessories",
    inStock: true
};

const products: Product[] = [product1, product2, product3];

// 💡 Объяснение (п.4):
// description: string  — свойство ОБЯЗАТЕЛЬНО, объект без него вызовет ошибку.
// description?: string — свойство НЕОБЯЗАТЕЛЬНО, объект может его не содержать.
// При обращении к необязательному свойству его тип становится string | undefined.


// ============================================================
// 6. Функция вывода товара
// ============================================================
function printProduct(product: Product): void {
    console.log(`Товар: ${product.name}`);
    console.log(`Цена: ${product.price} руб.`);
    console.log(`Категория: ${product.category}`);
    console.log(`В наличии: ${product.inStock ? "да" : "нет"}`);
    if (product.description) {
        console.log(`Описание: ${product.description}`);
    }
    console.log("---");
}

console.log("\n--- Все товары ---");
products.forEach(printProduct);


// ============================================================
// 7. Функция поиска товара
// ============================================================
function findProductById(
    products: Product[],
    id: number
): Product | undefined {
    return products.find((p) => p.id === id);
}

const result = findProductById(products, 2);
console.log("\n--- Поиск товара ---");
if (result) {
    console.log("Найден:", result.name);
} else {
    console.log("Товар не найден");
}

// 💡 Объяснение: функция возвращает Product | undefined,
// потому что товара с таким id может не существовать в массиве.
// Array.prototype.find() возвращает undefined, если ничего не найдено.
// TypeScript честно отражает это в типе, заставляя нас проверять результат.


// ============================================================
// 8. Фильтрация товаров (в наличии)
// ============================================================
function getAvailableProducts(products: Product[]): Product[] {
    return products.filter((p) => p.inStock === true);
}

const availableProducts = getAvailableProducts(products);
console.log("\n--- Товары в наличии ---");
console.log(availableProducts.map((p) => p.name));


// ============================================================
// 9. Фильтрация по цене
// ============================================================
function getProductsByMaxPrice(
    products: Product[],
    maxPrice: number
): Product[] {
    return products.filter((p) => p.price <= maxPrice);
}

console.log("\n--- Товары до 50000 руб. ---");
console.log(getProductsByMaxPrice(products, 50000).map((p) => p.name));


// ============================================================
// 10. Interface User
// ============================================================
type UserRole = "admin" | "manager" | "customer";

interface User {
    id: number;
    name: string;
    email: string;
    role: UserRole;
}

const admin: User = {
    id: 1,
    name: "Анна",
    email: "anna@example.com",
    role: "admin"
};

const manager: User = {
    id: 2,
    name: "Ольга",
    email: "olga@example.com",
    role: "manager"
};

const customer: User = {
    id: 3,
    name: "Пётр",
    email: "petr@example.com",
    role: "customer"
};


// ============================================================
// 11. Расширение интерфейса
// ============================================================
interface Admin extends User {
    permissions: string[];
}

const administrator: Admin = {
    id: 4,
    name: "Иван",
    email: "ivan@example.com",
    role: "admin",
    permissions: ["create", "edit", "delete"]
};

console.log("\n--- Администратор ---");
console.log(administrator);

// 💡 Объяснение: extends User означает, что интерфейс Admin
// наследует ВСЕ поля из User (id, name, email, role) и добавляет
// свои собственные (permissions). Это позволяет переиспользовать
// описание общих полей и строить иерархию типов.


// ============================================================
// 12. DTO
// ============================================================
interface CreateProductDto {
    name: string;
    price: number;
    category: ProductCategory;
}

const newProduct: CreateProductDto = {
    name: "Монитор",
    price: 32000,
    category: "computers"
};

console.log("\n--- DTO нового товара ---");
console.log(newProduct);
