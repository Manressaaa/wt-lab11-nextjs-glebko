type Product = { id: number; name: string; price: number };

async function getProduct(id: string): Promise<Product | null> {
    const res = await fetch("http://localhost:3000/api/products", { cache: "no-store" });
    const products: Product[] = await res.json();
    return products.find((p) => p.id === Number(id)) || null;
}

export default async function ProductPage({ params }: { params: { id: string } }) {
    const product = await getProduct(params.id);

    if (!product) return <main style={{ padding: '40px' }}><h1>Товар не найден</h1></main>;

    return (
        <main style={{ padding: '40px', fontFamily: 'sans-serif' }}>
            <h1>Карточка товара</h1>
            <h2>{product.name}</h2>
            <p>Цена: {product.price} BYN</p>
        </main>
    );
}