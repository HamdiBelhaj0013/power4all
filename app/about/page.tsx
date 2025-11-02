import Navbar from '../../components/Navbar';
import Image from 'next/image';

export default function About() {
  return (
    <main>
      <Navbar />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-energy-green to-energy-dark text-white py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">About Power4All</h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto">
            Powering Our Country with Sustainable Solutions
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-energy-dark mb-6">
              From Sunlight to Solutions
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-8">
              Energy is a basic need for every person and community. Many struggle to access clean, 
              reliable, and affordable energy. Our NGO works to change this by promoting solar energy 
              and energy-saving solutions, helping communities save money, protect the environment, 
              and improve their quality of life.
            </p>
            <div className="inline-block bg-energy-lime text-energy-dark px-6 py-3 rounded-full font-semibold">
              Where clean energy powers progress, protects the environment, and improves daily life for all
            </div>
          </div>
        </div>
      </section>

      {/* Board of Directors - Large Photo Section */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <span className="inline-block bg-energy-lime text-energy-dark px-4 py-2 rounded-full text-sm font-semibold mb-4">
              OUR LEADERSHIP
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-energy-dark mb-4">
              Meet Our Board of Directors
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              A dedicated team committed to bringing clean energy to every Tunisian community
            </p>
          </div>

          {/* Large Board Photo Placeholder */}
          <div className="mb-16">
            <div className="relative w-full h-[500px] md:h-[600px] bg-gradient-to-br from-energy-lime/20 to-energy-green/20 rounded-3xl overflow-hidden shadow-2xl border-4 border-energy-lime">
              {/* Replace this with actual image */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-4">📸</div>
                  <p className="text-2xl font-semibold text-energy-dark">Board of Directors Photo</p>
                  <p className="text-gray-600 mt-2">Replace with actual team photo</p>
                </div>
              </div>
              <Image
                src="/board-photo.jpg"
                alt="Power4All Board of Directors"
                fill
                className="object-contain"
                priority
              />
            </div>
          </div>

          {/* Board Members Details */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow border-t-4 border-energy-lime">
              <div className="flex items-center mb-4">
                <div className="w-16 h-16 bg-energy-lime rounded-full flex items-center justify-center text-2xl mr-4">
                  👔
                </div>
                <div>
                  <h3 className="text-xl font-bold text-energy-dark">Hamdi Belhadj</h3>
                  <p className="text-energy-green font-semibold">President</p>
                </div>
              </div>
              <p className="text-gray-600">
                Leads the NGO and defines its strategic vision for sustainable energy in Tunisia.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow border-t-4 border-energy-green">
              <div className="flex items-center mb-4">
                <div className="w-16 h-16 bg-energy-green rounded-full flex items-center justify-center text-2xl mr-4">
                  🤝
                </div>
                <div>
                  <h3 className="text-xl font-bold text-energy-dark">Takwa Belguith</h3>
                  <p className="text-energy-green font-semibold">Vice President</p>
                </div>
              </div>
              <p className="text-gray-600">
                Assists the President and coordinates operations across all our projects.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow border-t-4 border-energy-dark">
              <div className="flex items-center mb-4">
                <div className="w-16 h-16 bg-energy-dark rounded-full flex items-center justify-center text-2xl mr-4">
                  📋
                </div>
                <div>
                  <h3 className="text-xl font-bold text-energy-dark">Aya Daikhi</h3>
                  <p className="text-energy-green font-semibold">General Secretary</p>
                </div>
              </div>
              <p className="text-gray-600">
                Manages administration and maintains all official records and documentation.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow border-t-4 border-energy-lime">
              <div className="flex items-center mb-4">
                <div className="w-16 h-16 bg-energy-lime rounded-full flex items-center justify-center text-2xl mr-4">
                  💰
                </div>
                <div>
                  <h3 className="text-xl font-bold text-energy-dark">Maryem Zayeni</h3>
                  <p className="text-energy-green font-semibold">Treasurer</p>
                </div>
              </div>
              <p className="text-gray-600">
                Handles finances and ensures complete transparency in all transactions.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow border-t-4 border-energy-green">
              <div className="flex items-center mb-4">
                <div className="w-16 h-16 bg-energy-green rounded-full flex items-center justify-center text-2xl mr-4">
                  📊
                </div>
                <div>
                  <h3 className="text-xl font-bold text-energy-dark">Asma Rhayem</h3>
                  <p className="text-energy-green font-semibold">Project Coordinator</p>
                </div>
              </div>
              <p className="text-gray-600">
                Oversees project planning and execution to ensure successful implementation.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow border-t-4 border-energy-dark">
              <div className="flex items-center mb-4">
                <div className="w-16 h-16 bg-energy-dark rounded-full flex items-center justify-center text-2xl mr-4">
                  📢
                </div>
                <div>
                  <h3 className="text-xl font-bold text-energy-dark">Nour Ghezal</h3>
                  <p className="text-energy-green font-semibold">Communication Manager</p>
                </div>
              </div>
              <p className="text-gray-600">
                Manages media, branding, and public outreach to amplify our impact.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-energy-dark mb-6">
              Our Core Values
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Guided by Strong Values - Protecting Today, Preserving Tomorrow
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-energy-lime/10 to-white p-8 rounded-2xl border border-energy-lime hover:shadow-xl transition-shadow">
              <div className="text-4xl mb-4">🌍</div>
              <h3 className="text-xl font-bold text-energy-dark mb-3">Environmental Responsibility</h3>
              <p className="text-gray-600">
                Using Tunisia's natural resources (sun, wind, water) wisely and sustainably for future generations.
              </p>
            </div>

            <div className="bg-gradient-to-br from-energy-green/10 to-white p-8 rounded-2xl border border-energy-green hover:shadow-xl transition-shadow">
              <div className="text-4xl mb-4">💡</div>
              <h3 className="text-xl font-bold text-energy-dark mb-3">Energy as a Human Right</h3>
              <p className="text-gray-600">
                We believe that energy access is a human right, not a privilege. Everyone deserves clean power.
              </p>
            </div>

            <div className="bg-gradient-to-br from-energy-dark/10 to-white p-8 rounded-2xl border border-energy-dark hover:shadow-xl transition-shadow">
              <div className="text-4xl mb-4">🤝</div>
              <h3 className="text-xl font-bold text-energy-dark mb-3">Equality & Solidarity</h3>
              <p className="text-gray-600">
                Promoting equality, justice, and solidarity ensuring that no community is left behind.
              </p>
            </div>

            <div className="bg-gradient-to-br from-energy-lime/10 to-white p-8 rounded-2xl border border-energy-lime hover:shadow-xl transition-shadow">
              <div className="text-4xl mb-4">⚖️</div>
              <h3 className="text-xl font-bold text-energy-dark mb-3">Positive Impact</h3>
              <p className="text-gray-600">
                Every project we launch aims to create positive social and environmental impact.
              </p>
            </div>

            <div className="bg-gradient-to-br from-energy-green/10 to-white p-8 rounded-2xl border border-energy-green hover:shadow-xl transition-shadow">
              <div className="text-4xl mb-4">🌟</div>
              <h3 className="text-xl font-bold text-energy-dark mb-3">Innovation & Education</h3>
              <p className="text-gray-600">
                Promoting renewable energy awareness through innovation and education, especially among youth.
              </p>
            </div>

            <div className="bg-gradient-to-br from-energy-dark/10 to-white p-8 rounded-2xl border border-energy-dark hover:shadow-xl transition-shadow">
              <div className="text-4xl mb-4">⚡</div>
              <h3 className="text-xl font-bold text-energy-dark mb-3">Community Empowerment</h3>
              <p className="text-gray-600">
                Empowering local communities, especially in rural areas, to build their own energy solutions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Vision */}
            <div className="bg-white p-10 rounded-2xl shadow-xl border-t-4 border-energy-lime">
              <div className="text-5xl mb-6 text-center">🔮</div>
              <h2 className="text-3xl font-bold text-energy-dark mb-6 text-center">Our Vision</h2>
              <div className="space-y-4 text-gray-700">
                <p className="font-semibold text-energy-green">A Tunisia Powered by Renewable Energy:</p>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <span className="text-energy-lime mr-2 text-xl">☀️</span>
                    <span>Solar energy generating clean electricity across the nation</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-energy-lime mr-2 text-xl">🌬️</span>
                    <span>Wind energy through small and large-scale turbines</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-energy-lime mr-2 text-xl">🏠</span>
                    <span>Powering households, schools, hospitals, and businesses</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-energy-lime mr-2 text-xl">👷</span>
                    <span>Creating new jobs in renewable energy sectors</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-energy-lime mr-2 text-xl">🌿</span>
                    <span>Reducing dependence on fossil fuels and lowering emissions</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Mission */}
            <div className="bg-white p-10 rounded-2xl shadow-xl border-t-4 border-energy-green">
              <div className="text-5xl mb-6 text-center">🎯</div>
              <h2 className="text-3xl font-bold text-energy-dark mb-6 text-center">Our Mission</h2>
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-energy-lime rounded-full flex items-center justify-center text-2xl mr-4 flex-shrink-0">
                    ☀️
                  </div>
                  <div>
                    <h3 className="font-bold text-energy-dark mb-2">Promote Solar & Wind Energy</h3>
                    <p className="text-gray-600 text-sm">Advocate for the adoption of renewable energy sources across Tunisia.</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 bg-energy-green rounded-full flex items-center justify-center text-2xl mr-4 flex-shrink-0">
                    🚀
                  </div>
                  <div>
                    <h3 className="font-bold text-energy-dark mb-2">Support Green Startups</h3>
                    <p className="text-gray-600 text-sm">Build local green solutions and support Tunisian innovation.</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 bg-energy-dark rounded-full flex items-center justify-center text-2xl mr-4 flex-shrink-0">
                    📚
                  </div>
                  <div>
                    <h3 className="font-bold text-energy-dark mb-2">Raise Awareness</h3>
                    <p className="text-gray-600 text-sm">Educate communities to adopt sustainable energy and reduce waste.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Statement */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-energy-dark mb-4">The Challenge We're Addressing</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Understanding the energy crisis in Tunisia
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-red-50 p-6 rounded-xl border-l-4 border-red-500">
              <h3 className="text-xl font-bold text-red-700 mb-3">The Problem</h3>
              <p className="text-gray-700">
                Many people rely on expensive and polluting energy sources, such as fuelwood, 
                kerosene, and diesel generators.
              </p>
            </div>

            <div className="bg-orange-50 p-6 rounded-xl border-l-4 border-orange-500">
              <h3 className="text-xl font-bold text-orange-700 mb-3">Who Is Affected</h3>
              <ul className="space-y-2 text-gray-700 text-sm">
                <li>• Low-income families with high energy bills</li>
                <li>• Schools and students facing power shortages</li>
                <li>• Small businesses with unreliable electricity</li>
                <li>• Nearly 30% of rural households without regular power</li>
              </ul>
            </div>

            <div className="bg-yellow-50 p-6 rounded-xl border-l-4 border-yellow-500">
              <h3 className="text-xl font-bold text-yellow-700 mb-3">Why It Matters</h3>
              <ul className="space-y-2 text-gray-700 text-sm">
                <li>• Air pollution and carbon emissions</li>
                <li>• Health problems from dirty energy</li>
                <li>• Limited education and work opportunities</li>
                <li>• Communities cannot develop without energy</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-energy-green to-energy-dark text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Ready to Light Up Tunisia Together?
          </h2>
          <p className="text-xl mb-8">
            Join us in our mission to bring clean, affordable energy to every Tunisian home.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="bg-energy-lime text-energy-dark px-8 py-4 rounded-xl font-bold text-lg hover:bg-white transition-all shadow-lg">
              Join Our Team
            </button>
            <button className="border-2 border-energy-lime px-8 py-4 rounded-xl font-bold text-lg hover:bg-energy-lime hover:text-energy-dark transition-all">
              Learn More
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}