const products = [
    { id: 1, name: "Ноутбук", price: 2500, category: "Электроника", isAvailable: true },
    { id: 2, name: "Мышь", price: 80, category: "Аксессуары", isAvailable: true },
    { id: 3, name: "Клавиатура", price: 150, category: "Аксессуары", isAvailable: false }
];

export async function GET() {
    return Response.json(products);
}