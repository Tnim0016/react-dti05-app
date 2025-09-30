import { Link } from "react-router-dom";
export default function Navbar({hc,pc,ac,cc}) {
  return (
    <>
      <div className="flex Justify-around bg-black text-white py-10">
        <h1 className="text-3xl font-bold">Tnim</h1>
        <Link style={{ hc }} to="/">Home</Link>
        <Link style={{ ac }} to="/About">About</Link>
        <Link style={{ pc }} to="/Portfolio">Portfolio</Link>
        <Link style={{ cc }}
          to="/Contact"
          className="border-2 border-white py-2 px-6 rounded-3xl border-2"
        >Let's Talk</Link>
      </div>
    </>
  );
}
