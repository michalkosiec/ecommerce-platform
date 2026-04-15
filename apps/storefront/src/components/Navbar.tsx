import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center p-4 border-b">
      <Link href="/" className="text-xl font-bold">
        MyApp
      </Link>
      <div className="flex gap-4">
        <Link href="/catalog" className="text-gray-200 hover:text-blue-500">
          Catalog
        </Link>
        <Link href="/orders" className="text-gray-200 hover:text-blue-500">
          Orders
        </Link>
      </div>
    </nav>
  );
}
