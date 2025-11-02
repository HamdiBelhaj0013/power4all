export default function Hero() {
  return (
    <div className="relative bg-gradient-to-r from-energy-green to-energy-dark h-96">
      <div className="max-w-7xl mx-auto px-4 h-full flex items-center">
        <div className="text-white">
          <h1 className="text-5xl font-bold mb-4">Power4All</h1>
          <p className="text-xl mb-2 text-energy-lime font-semibold">
            Promoting Affordable & Clean Energy for Everyone
          </p>
          <p className="text-lg mb-8">
            Educating communities on green energy solutions and SDG 7
          </p>
          <div className="flex gap-4">
            <button className="bg-energy-lime text-energy-dark px-6 py-3 rounded-lg font-semibold hover:bg-energy-light">
              Get Involved
            </button>
<a 
  href="https://sdgs.un.org/goals/goal7"
  target="_blank"
  rel="noopener noreferrer"
  className="border-2 border-energy-lime text-energy-lime px-6 py-3 rounded-lg font-semibold hover:bg-energy-lime hover:text-energy-dark inline-block text-center"
>
  Learn About SDG 7
</a>
          </div>
        </div>
      </div>
    </div>
  );
}
