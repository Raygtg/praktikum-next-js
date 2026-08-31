// params menampung variabel yang ada di dalam kurung siku [productId]
export default async function ProductDetail({ params }: { params: Promise<{ productId: string }> }) {
  
  // 1. Ambil nilai productId dari URL
  const { productId } = await params;

  // 2. Tampilkan nilai tersebut ke layar (atau gunakan untuk ambil data dari database)
  return (
    <div>
      <h1>Halaman Produk: {productId}</h1>
    </div>
  );
}