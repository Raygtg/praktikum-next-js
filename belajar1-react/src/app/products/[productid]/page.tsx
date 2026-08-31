export default async function ProductDetail({
  params,
}: {
  params: Promise<{ productId: string }>;
}) {
  const { productId } = await params;

  return (
    <div>
      <h1>Detail Produk</h1>
      <p>Ini adalah halaman untuk Produk ID: {productId}</p>
    </div>
  );
}