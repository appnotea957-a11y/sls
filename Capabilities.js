export default function Capabilities() {
  return (
    <section id="capabilities" className="py-20 bg-black text-white">
      <div className="max-w-screen-xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12">Our Capabilities</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {['Aircraft Systems', 'Propulsion', 'Technology', 'Space Systems', 'Defense Solutions'].map((capability, index) => (
            <div key={index} className="text-center">
              <div className="text-5xl mb-4">🚀</div>
              <h3 className="text-2xl font-semibold">{capability}</h3>
              <p className="text-gray-400 mt-4">Brief description of {capability}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
