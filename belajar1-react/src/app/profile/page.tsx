import Link from "next/link";

export default function Profile() {
  return (
    <div>
      <h1>Profile</h1>
      <p>Nama: Muhammad Rayyan Faza</p>
      <p>NIM/NIS: 12345678</p>
      <p>Kelas: XII RPL</p>
      <Link href="/">Kembali ke Home</Link>
    </div>
  );
}