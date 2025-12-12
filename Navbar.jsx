export default function Navbar() {
  return (
    <nav className="w-full flex justify-between items-center px-10 py-4 bg-black text-white">
      <h1 className="text-3xl font-extrabold text-purple-400">MyReact</h1>

      <ul className="flex gap-10 text-lg">
        <li>Home</li>
        <li>Projects</li>
        <li>About</li>
        <li>Contact</li>
      </ul>
    </nav>
  );
}
