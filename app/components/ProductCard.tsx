type ProductCardProps = {
    name: string;
    price: number;
    category?: string; 
    isAvailable?: boolean;
};

export default function ProductCard({ name, price, category, isAvailable }: ProductCardProps) {
    return (
        <article style={{ border: '1px solid #ccc', borderRadius: '8px', padding: '16px', margin: '10px 0' }}>
            <h2>{name}</h2>
            {category && <p style={{ color: 'gray', fontSize: '0.9em' }}>Категория: {category}</p>}
            <p style={{ fontWeight: 'bold' }}>Цена: {price} BYN</p>
            <p style={{ color: isAvailable ? 'green' : 'red' }}>
                {isAvailable ? 'В наличии' : 'Нет в наличии'}
            </p>
        </article>
    );
}