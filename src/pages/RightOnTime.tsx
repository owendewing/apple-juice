export default function RightOnTime() {
  return (
    <div className="min-h-screen bg-[#F1F1F0] text-white">
      <div
        className="h-[60vh] bg-no-repeat bg-[length:auto_130%] bg-[93%_-30%] sm:bg-cover sm:bg-[70%_25%] md:bg-[center_30%] lg:bg-[center_0%] flex items-end"
        style={{ backgroundImage: "url('/images/RightOnTime.png')" }}
      >
        <div className=" w-full p-12">
          <h1 className="text-white text-4xl sm:text-4xl md:tsext-5xl lg:text-6xl font-secondary drop-shadow-[0_10px_30px_rgba(0,0,0,0.95)]">
            RIGHT ON TIME
          </h1>
        </div>
      </div>
      <div className=" px-12 pt-10 pb-20">
        <p className="text-lg text-black mb-10 leading-relaxed font-secondary uppercase">
          When a young man with an intellectual disability boards the wrong bus
          on his first solo commute to work, he must navigate an unfamiliar
          situation with a dying phone. But when he encounters an elderly man
          who has also lost his way, he risks being late for his shift to help a
          stranger find his way home.
        </p>
        <div className="space-y-3 text-black ">
          <p className="font-third">
            <span className="font-main">Directed By:</span> Jillian Caforio
          </p>
          <p className="font-third">
            <span className="font-main">Written By:</span> Jillian Caforio and
            Jonathan Caforio
          </p>
          <p className="font-third">
            <span className="font-main">Producer</span> Jillian Caforio
          </p>
        </div>
      </div>
    </div>
  );
}
