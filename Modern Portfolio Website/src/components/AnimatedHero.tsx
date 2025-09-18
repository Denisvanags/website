import Aurora from "./Aurora";

export default function AnimatedHero() {
  return (
    <section className="relative h-screen flex flex-col justify-center items-center text-white overflow-hidden">
      {/* Aurora background */}
      <div className="absolute inset-0 -z-10">
        <Aurora
          colorStops={["#3A29FF", "#FF94B4", "#FF3232"]}
          blend={0.5}
          amplitude={1.0}
          speed={0.6}
        />
      </div>

      {/* Your original hero content stays here */}
      <h1 className="text-6xl font-bold">D&O Collective</h1>
      <p className="mt-4 text-lg">Professional Web Design Agency</p>
      <button className="mt-8 px-6 py-3 bg-indigo-600 rounded-lg hover:bg-indigo-700 transition">
        Get Started
      </button>
    </section>
  );
}
