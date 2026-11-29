import Link from "next/link";

export default function Home() {
    return (
        <main style={{ padding: '40px', fontFamily: 'sans-serif' }}>
            <h1>Web-технологии</h1>
            <p>Обзорная работа по Next.js</p>
            <p>Разработка современных веб-приложений с использованием React и Next.js.</p>

            <nav style={{ marginTop: '20px' }}>
                <ul style={{ listStyleType: 'none', padding: 0 }}>
                    <li style={{ margin: '10px 0' }}>
                        <Link href="/about" style={{ color: 'blue', textDecoration: 'underline' }}>О приложении</Link>
                    </li>
                    <li>
                        <Link href="/products" style={{ color: 'blue', textDecoration: 'underline' }}>Товары</Link>
                    </li>
                </ul>
            </nav>
        </main>
    );
}