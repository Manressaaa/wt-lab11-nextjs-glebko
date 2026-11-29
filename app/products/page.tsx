import ProductCard from "../components/ProductCard";

type Product = {
    id: number;
    name: string;
    price: number;
    category?: string;
    isAvailable?: boolean;
};

async function getProducts(): Promise<Product[]> {
    const res = await fetch("http://localhost:3000/api/products", {
        cache: "no-store",
    });
    if (!res.ok) throw new Error("Failed to fetch");
    return res.json();
}

export default async function Products() {
    const products = await getProducts();

    return (
        <main style={{ padding: '40px', fontFamily: 'sans-serif' }}>
            <h1>Товары</h1>
            {products.map((product) => (
                <ProductCard
                    key={product.id}
                    name={product.name}
                    price={product.price}
                    category={product.category || "Общее"} 
                    isAvailable={product.isAvailable ?? true}
                />
            ))}
        </main>
    );
}