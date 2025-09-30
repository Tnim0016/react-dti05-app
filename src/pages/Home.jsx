import Navbar from "../components/Navbar";

export default function Home() {
  const hc = { color: "yellow" };
  return (
    <>
      <Navbar hc={hc} />
      Home
      <div className="flex items-center justify-center mr-20">
        {/*ทางซ้าย*/}
        <div className="text-white">
          <h1 className="text-3xl">Frontend web</h1>
          <h1>developer!</h1>
          <br />
          <span>Hi, I’m Tnim SAU. A passionate Front-end </span>
          <br />
          <span>Web Developer based in Thailand.</span>
        </div>
        {/*ทางขวา*/}
        <div className="ml-20">
          <img className="w-50 " src="profile.jpg" alt="profile" />
        </div>
      </div>
    </>
  );
}
