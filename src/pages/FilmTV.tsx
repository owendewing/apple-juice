import { Link } from "react-router-dom";

export default function FilmTV() {
  return (
    <div className="min-h-screen bg-[#F1F1F0] text-white">
      <div
        className="h-[60vh] bg-cover bg-center flex items-end"
        style={{ backgroundImage: "url('/images/AppleJuiceStill.jpeg')" }}
      >
        <div className=" w-full p-12">
          <h1 className="text-white text-6xl font-secondary drop-shadow-[0_10px_30px_rgba(0,0,0,0.95)]">
            OUR SLATE
          </h1>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-12 px-12 pt-32 pb-20">
        {/* Life Is Better With No Ice */}
        <Link
          to="/film-tv/lifeisbetterwithnoice"
          className="group block overflow-hidden rounded-lg"
        >
          <div className="relative">
            {/* Image */}
            <img
              src="/images/C872DD6C-0955-4C0A-BA97-4684FBBE13D3.jpeg"
              alt="Life Is Better With No Ice"
              className="w-full h-105 object-cover object-center scale-[1.08] transform transition duration-500 group-hover:scale-[1.14]"
            />

            {/* Dark overlay */}
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/50 transition duration-500"></div>

            {/* Title */}
            <div className="absolute bottom-6 left-6 text-2xl font-semibold">
              Life Is Better With No Ice
            </div>

            {/* Status tab */}
            <div className="absolute top-4 left-4 bg-white text-black text-xs px-3 py-1 rounded-full">
              Completed
            </div>
          </div>
        </Link>

        {/* The 12th Man */}
        <Link
          to="/film-tv/twelfthman"
          className="group block overflow-hidden rounded-lg"
        >
          <div className="relative">
            <img
              src="/images/TwelfthMan.jpg"
              alt="The 12th Man"
              className="w-full h-105 object-cover transform transition duration-500 group-hover:scale-110"
            />

            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/50 transition duration-500"></div>

            <div className="absolute bottom-6 left-6 text-2xl font-semibold">
              The 12th Man
            </div>

            <div className="absolute top-4 left-4 bg-white text-black text-xs px-3 py-1 rounded-full">
              Development
            </div>
          </div>
        </Link>
        <Link
          to="/film-tv/bentriver"
          className="group block overflow-hidden rounded-lg"
        >
          <div className="relative">
            <img
              src="/images/BentRiver.jpeg"
              alt="Bent River"
              className="w-full h-105 object-cover transform transition duration-500 group-hover:scale-110"
            />

            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/50 transition duration-500"></div>

            <div className="absolute bottom-6 left-6 text-2xl font-semibold">
              Bent River
            </div>

            <div className="absolute top-4 left-4 bg-white text-black text-xs px-3 py-1 rounded-full">
              Development
            </div>
          </div>
        </Link>
        <Link
          to="/film-tv/degrees"
          className="group block overflow-hidden rounded-lg"
        >
          <div className="relative">
            <img
              src="/images/Degrees.JPG"
              alt="Degrees"
              className="w-full h-105 object-cover transform transition duration-500 group-hover:scale-110"
            />

            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/50 transition duration-500"></div>

            <div className="absolute bottom-6 left-6 text-2xl font-semibold">
              Degrees
            </div>

            <div className="absolute top-4 left-4 bg-white text-black text-xs px-3 py-1 rounded-full">
              Development
            </div>
          </div>
        </Link>
        <Link
          to="/film-tv/rightontime"
          className="group block overflow-hidden rounded-lg"
        >
          <div className="relative">
            <img
              src="/images/RightOnTime.png"
              alt="Right on Time"
              className="w-full h-105 object-cover object-[95%_center] scale-[1.15] md:scale-100 md:object-center transform transition duration-500 group-hover:scale-110"
            />

            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/50 transition duration-500"></div>

            <div className="absolute bottom-6 left-6 text-2xl font-semibold">
              Right on Time
            </div>

            <div className="absolute top-4 left-4 bg-white text-black text-xs px-3 py-1 rounded-full">
              Development
            </div>
          </div>
        </Link>
      </div>
    </div>
  );
}
