import Link from "next/link";

export default function Home() {
  return (
    <div>
      <h1>Selamat Datang di Praktikum Next.js</h1>
      <p>Pilih menu navigasi di bawah ini untuk berpindah halaman tanpa reload:</p>

      <nav>
        <ul>
          {/* Praktikum 1 */}
          <li>
            <Link href="/profile">👉 Halaman Profile</Link>
          </li>

          {/* Praktikum 2 */}
          <li>
            <Link href="/about">👉 Halaman About</Link>
          </li>

          {/* Praktikum 2 & 3: Blogs */}
          <li>
            <Link href="/blogs">👉 Halaman Daftar Blogs</Link>
          </li>
          <li>
            <Link href="/blogs/1">👉 Contoh Blog Dinamis (/blogs/1)</Link>
          </li>

          {/* Praktikum 3: Products & Reviews */}
          <li>
            <Link href="/products">👉 Halaman Daftar Produk</Link>
          </li>
          <li>
            <Link href="/products/1">👉 Contoh Detail Produk (/products/1)</Link>
          </li>
          <li>
            <Link href="/products/1/review/1">👉 Contoh Review Produk (/products/1/review/1)</Link>
          </li>
        </ul>
      </nav>
    </div>
  );
}