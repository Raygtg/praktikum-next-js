export default async function BlogDetail({
  params,
}: {
  params: Promise<{ blogId: string }>;
}) {
  const { blogId } = await params;

  return (
    <div>
      <h1>Halaman Blog Dinamis</h1>
      <p>Anda sedang membaca artikel blog dengan ID: {blogId}</p>
    </div>
  );
}