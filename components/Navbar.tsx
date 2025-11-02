import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="bg-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <img src="/logo.png" alt="NGO Logo" className="h-10 w-10 mr-3" />
            <span className="font-bold text-xl text-gray-800">Your NGO Name</span>
          </div>
          <div className="hidden md:flex space-x-8">
            <Link href="/" className="text-gray-700 hover:text-blue-600">Home</Link>
            <Link href="/about" className="text-gray-700 hover:text-blue-600">About Us</Link>
            <Link href="/work" className="text-gray-700 hover:text-blue-600">Our Work</Link>
            <Link href="/get-involved" className="text-gray-700 hover:text-blue-600">Get Involved</Link>
            <Link href="/contact" className="text-gray-700 hover:text-blue-600">Contact</Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
