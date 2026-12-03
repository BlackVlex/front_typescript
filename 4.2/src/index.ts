// ============================================================
// 1. Класс товара
// ============================================================
class Product {
    id: number;
    name: string;
    private _price: number = 0; // ✅ ИСПРАВЛЕНО: добавлена инициализация
    category: string;
    inStock: boolean;

    constructor(
        id: number,
        name: string,
        price: number,
        category: string,
        inStock: boolean
    ) {
        this.id = id;
        this.name = name;
        this.price = price; // вызываем сеттер
        this.category = category;
        this.inStock = inStock;
    }

    getInfo(): string {
        const stockStatus = this.inStock ? "в наличии" : "нет в наличии";
        return `${this.name} — ${this._price} руб. — ${stockStatus}`;
    }

    get price(): number {
        return this._price;
    }

    set price(value: number) {
        if (value < 0) {
            console.log("Цена не может быть отрицательной");
            return;
        }
        this._price = value;
    }

    static comparePrice(product1: Product, product2: Product): Product {
        return product1.price >= product2.price ? product1 : product2;
    }
}

const product1 = new Product(1, "Ноутбук", 85000, "computers", true);
const product2 = new Product(2, "Телефон", 45000, "phones", false);
const product3 = new Product(3, "Мышь", 2500, "accessories", true);

console.log("--- Товары ---");
console.log(product1.getInfo());
console.log(product2.getInfo());
console.log(product3.getInfo());

console.log("\n--- Проверка цены ---");
product1.price = 90000;
console.log("Новая цена:", product1.price);
product1.price = -100; // вызовет предупреждение в консоли


// ============================================================
// 5. Наследование
// ============================================================
class DiscountProduct extends Product {
    discount: number;

    constructor(
        id: number,
        name: string,
        price: number,
        category: string,
        inStock: boolean,
        discount: number
    ) {
        super(id, name, price, category, inStock);
        this.discount = discount;
    }

    getDiscountPrice(): number {
        return this.price * (1 - this.discount / 100);
    }

    getInfo(): string {
        const baseInfo = super.getInfo();
        return `${baseInfo} (скидка ${this.discount}%, цена: ${this.getDiscountPrice()} руб.)`;
    }
}

const discountProduct = new DiscountProduct(4, "Клавиатура", 7000, "accessories", true, 20);
console.log("\n--- Товар со скидкой ---");
console.log(discountProduct.getInfo());


// ============================================================
// 6. Обобщённая функция
// ============================================================
function getFirst<T>(items: T[]): T | undefined {
    return items.length > 0 ? items[0] : undefined;
}

console.log("\n--- Generic-функция ---");
const numbers = [10, 20, 30];
console.log("Первое число:", getFirst(numbers));

const names = ["Анна", "Иван", "Мария"];
console.log("Первое имя:", getFirst(names));


// ============================================================
// 7-8. Обобщённый ответ сервера и ошибки
// ============================================================
interface ApiResponse<T> {
    success: boolean;
    data: T;
    error?: string;
}

const productResponse: ApiResponse<Product> = {
    success: true,
    data: product1
};

const errorResponse: ApiResponse<Product | null> = {
    success: false,
    data: null,
    error: "Товар не найден"
};

console.log("\n--- Ответы сервера ---");
console.log("Один товар:", productResponse.data.name);

if (errorResponse.success) {
    console.log(errorResponse.data);
} else {
    console.log("Ошибка:", errorResponse.error);
}


// ============================================================
// 9-10. Generic-класс хранилища и поиск
// ============================================================
class Storage<T> {
    private items: T[] = [];

    add(item: T): void {
        this.items.push(item);
    }

    getAll(): T[] {
        return this.items;
    }

    find(callback: (item: T) => boolean): T | undefined {
        return this.items.find(callback);
    }
}

const productStorage = new Storage<Product>();
productStorage.add(product1);
productStorage.add(product2);
productStorage.add(product3);

const found = productStorage.find(product => product.id === 2);
console.log("\n--- Поиск в хранилище ---");
console.log("Найден товар:", found?.name);


// ============================================================
// ИТОГОВОЕ ЗАДАНИЕ: Каталог магазина
// ============================================================
console.log("\n\n========================================");
console.log("КАТАЛОГ ТОВАРОВ");
console.log("========================================\n");

const catalog = new Storage<Product>();

const laptop = new Product(1, "Ноутбук", 85000, "computers", true);
const monitor = new Product(2, "Монитор", 32000, "computers", true);
const mouse = new Product(3, "Мышь", 2500, "accessories", true);
const keyboard = new Product(4, "Клавиатура", 7000, "accessories", true);
const phone = new Product(5, "Телефон", 65000, "phones", false);

catalog.add(laptop);
catalog.add(monitor);
catalog.add(mouse);
catalog.add(keyboard);
catalog.add(phone);

catalog.getAll().forEach((product, index) => {
    console.log(`${index + 1}. ${product.name} — ${product.price} руб.`);
});

const foundProduct = catalog.find(p => p.id === 2);
console.log("\nНайден товар:");
console.log(foundProduct?.name || "Не найден");

const allProducts = catalog.getAll();
let mostExpensive: Product | undefined = allProducts[0];

for (const product of allProducts) {
    if (mostExpensive) {
        mostExpensive = Product.comparePrice(mostExpensive, product);
    } else {
        mostExpensive = product;
    }
}

console.log("\nСамый дорогой:");
if (mostExpensive) {
    console.log(mostExpensive.name);
} else {
    console.log("Каталог пуст");
}

const catalogResponse: ApiResponse<Product[]> = {
    success: true,
    data: catalog.getAll()
};

console.log("\nОтвет сервера:");
console.log(`success: ${catalogResponse.success}`);
console.log(`Количество товаров: ${catalogResponse.data.length}`);