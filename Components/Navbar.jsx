export default function Navbar() {
  return (
    <nav className="flex items-center justify-between px-8 py-6 border-b">
      
      {/* Logo */}
      <div className="text-xl font-bold">
        Cards Against Humanity
      </div>

      {/* Menu */}
      <div className="flex gap-8 text-sm font-medium">
        <a href="#" className="hover:underline">
          Shop
        </a>

        <a href="#" className="hover:underline">
          About
        </a>

        <a href="#" className="hover:underline">
          Contact
        </a>

        <a href="#" className="hover:underline">
          Cart
        </a>
      </div>

    </nav>
  );
}