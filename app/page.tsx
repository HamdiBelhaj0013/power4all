import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export default function Home() {
  return (
    <main className={inter.className}>
      <Navbar />
      <Hero />
      
      {/* Stats Section - Tunisia Focus */}
      <section className="py-16 bg-gradient-to-r from-energy-green to-energy-dark text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div className="transform hover:scale-105 transition-transform">
              <div className="text-5xl font-bold text-energy-lime mb-2">30%</div>
              <p className="text-sm uppercase tracking-wide">Renewable Energy Target 2030</p>
            </div>
            <div className="transform hover:scale-105 transition-transform">
              <div className="text-5xl font-bold text-energy-lime mb-2">1,000+</div>
              <p className="text-sm uppercase tracking-wide">Solar Projects in Tunisia</p>
            </div>
            <div className="transform hover:scale-105 transition-transform">
              <div className="text-5xl font-bold text-energy-lime mb-2">3,000h</div>
              <p className="text-sm uppercase tracking-wide">Annual Sunshine Hours</p>
            </div>
            <div className="transform hover:scale-105 transition-transform">
              <div className="text-5xl font-bold text-energy-lime mb-2">5GW</div>
              <p className="text-sm uppercase tracking-wide">Solar Potential by 2030</p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section - Tunisia */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <span className="inline-block bg-energy-lime text-energy-dark px-4 py-2 rounded-full text-sm font-semibold mb-4">
              OUR MISSION IN TUNISIA
            </span>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-energy-dark">
              Lighting Up Tunisia,<br />Powering the Future
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Power4All is committed to achieving SDG 7 in Tunisia by empowering communities 
              through sustainable energy education, infrastructure development, 
              and advocacy for clean power access across the country.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mt-12">
            <div className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-2xl border border-gray-200 hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-energy-lime rounded-full flex items-center justify-center text-3xl mb-4">
                🎓
              </div>
              <h3 className="text-xl font-bold mb-3 text-energy-dark">Education & Training</h3>
              <p className="text-gray-600">
                Empowering Tunisian communities with knowledge about renewable energy technologies and sustainable practices.
              </p>
            </div>
            <div className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-2xl border border-gray-200 hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-energy-green rounded-full flex items-center justify-center text-3xl mb-4">
                🔌
              </div>
              <h3 className="text-xl font-bold mb-3 text-energy-dark">Universal Access</h3>
              <p className="text-gray-600">
                Building infrastructure to ensure affordable and reliable energy reaches every Tunisian region.
              </p>
            </div>
            <div className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-2xl border border-gray-200 hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-energy-forest rounded-full flex items-center justify-center text-3xl mb-4">
                ♻️
              </div>
              <h3 className="text-xl font-bold mb-3 text-energy-dark">Sustainability</h3>
              <p className="text-gray-600">
                Promoting clean, renewable energy solutions adapted to Tunisia's unique climate and needs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section - Tunisia SDG 7 */}
      <section className="py-20 bg-gradient-to-b from-energy-lime/10 to-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <span className="inline-block bg-energy-green text-white px-4 py-2 rounded-full text-sm font-semibold mb-4">
              SDG 7: AFFORDABLE & CLEAN ENERGY
            </span>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-energy-dark">
              Our Initiatives in Tunisia
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Ensuring access to affordable, reliable, sustainable and modern energy for all Tunisians
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="group bg-white p-8 rounded-2xl shadow-lg border-t-4 border-energy-lime hover:shadow-2xl transition-all hover:-translate-y-2">
              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">🌞</div>
              <h3 className="text-2xl font-bold mb-4 text-energy-green">Solar Energy Education</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Training Tunisian communities on solar panel installation, maintenance, and management for clean electricity access.
              </p>
              <ul className="space-y-2 text-sm text-gray-500">
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-energy-lime rounded-full mr-2"></span>
                  Hands-on installation workshops
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-energy-lime rounded-full mr-2"></span>
                  Technical certification programs
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-energy-lime rounded-full mr-2"></span>
                  Community solar projects
                </li>
              </ul>
            </div>

            <div className="group bg-white p-8 rounded-2xl shadow-lg border-t-4 border-energy-green hover:shadow-2xl transition-all hover:-translate-y-2">
              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">💡</div>
              <h3 className="text-2xl font-bold mb-4 text-energy-green">Energy Efficiency</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Workshops on reducing energy consumption in Tunisian homes and businesses through efficient practices.
              </p>
              <ul className="space-y-2 text-sm text-gray-500">
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-energy-green rounded-full mr-2"></span>
                  Energy audit training
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-energy-green rounded-full mr-2"></span>
                  LED lighting programs
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-energy-green rounded-full mr-2"></span>
                  Smart home solutions
                </li>
              </ul>
            </div>

            <div className="group bg-white p-8 rounded-2xl shadow-lg border-t-4 border-energy-dark hover:shadow-2xl transition-all hover:-translate-y-2">
              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">🌬️</div>
              <h3 className="text-2xl font-bold mb-4 text-energy-green">Renewable Solutions</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Promoting wind, hydro, and biomass energy alternatives adapted to the Tunisian context.
              </p>
              <ul className="space-y-2 text-sm text-gray-500">
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-energy-dark rounded-full mr-2"></span>
                  Wind turbine installations
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-energy-dark rounded-full mr-2"></span>
                  Micro-hydro projects
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-energy-dark rounded-full mr-2"></span>
                  Biogas systems
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Stories Section - Tunisia */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <span className="inline-block bg-energy-lime text-energy-dark px-4 py-2 rounded-full text-sm font-semibold mb-4">
              REAL IMPACT
            </span>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-energy-dark">
              Stories from Tunisia
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-energy-lime/20 to-energy-light/20 p-8 rounded-2xl">
              <div className="flex items-start mb-4">
                <div className="w-12 h-12 bg-energy-lime rounded-full flex items-center justify-center text-2xl mr-4">
                  ⚡
                </div>
                <div>
                  <h3 className="text-xl font-bold text-energy-dark mb-2">Rural Electrification</h3>
                  <p className="text-sm text-gray-500 mb-4">Kef, Tunisia, 2024</p>
                </div>
              </div>
              <p className="text-gray-700 leading-relaxed">
                "Thanks to the solar microgrid installed by Power4All, our village now has 24/7 electricity. 
                Children can study in the evenings and our businesses are thriving. This is a historic 
                transformation for our community."
              </p>
              <p className="text-energy-green font-semibold mt-4">- Mohamed K., Village Leader</p>
            </div>

            <div className="bg-gradient-to-br from-energy-green/20 to-energy-dark/20 p-8 rounded-2xl">
              <div className="flex items-start mb-4">
                <div className="w-12 h-12 bg-energy-green rounded-full flex items-center justify-center text-2xl mr-4">
                  👩‍🏫
                </div>
                <div>
                  <h3 className="text-xl font-bold text-energy-dark mb-2">Women in Solar</h3>
                  <p className="text-sm text-gray-500 mb-4">Sfax, Tunisia, 2024</p>
                </div>
              </div>
              <p className="text-gray-700 leading-relaxed">
                "The solar technician training gave me financial independence. I now install and maintain 
                solar systems for my community, and I'm training 15 other Tunisian women to do the same. 
                This program has changed our lives."
              </p>
              <p className="text-energy-green font-semibold mt-4">- Amira B., Solar Technician</p>
            </div>
          </div>
        </div>
      </section>

      {/* Tunisia Regions Section */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-energy-dark">
              Our Areas of Operation
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Power4All operates across all regions of Tunisia
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow border-l-4 border-energy-lime">
              <h3 className="text-lg font-bold text-energy-dark mb-2">North-West</h3>
              <p className="text-sm text-gray-600">Jendouba, Le Kef, Siliana, Béja</p>
              <div className="mt-3 text-xs text-energy-green font-semibold">12 active projects</div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow border-l-4 border-energy-green">
              <h3 className="text-lg font-bold text-energy-dark mb-2">North-East</h3>
              <p className="text-sm text-gray-600">Tunis, Ariana, Ben Arous, Nabeul</p>
              <div className="mt-3 text-xs text-energy-green font-semibold">25 active projects</div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow border-l-4 border-energy-dark">
              <h3 className="text-lg font-bold text-energy-dark mb-2">Central</h3>
              <p className="text-sm text-gray-600">Sousse, Monastir, Mahdia, Kairouan</p>
              <div className="mt-3 text-xs text-energy-green font-semibold">18 active projects</div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow border-l-4 border-energy-forest">
              <h3 className="text-lg font-bold text-energy-dark mb-2">South</h3>
              <p className="text-sm text-gray-600">Sfax, Gabès, Médenine, Tataouine</p>
              <div className="mt-3 text-xs text-energy-green font-semibold">22 active projects</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section - Tunisia */}
      <section className="py-20 bg-gradient-to-br from-energy-green via-energy-dark to-energy-forest text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-energy-lime rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-energy-light rounded-full blur-3xl"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Join the Clean Energy Revolution in Tunisia
          </h2>
          <p className="text-xl md:text-2xl mb-12 max-w-3xl mx-auto leading-relaxed">
            Together we can achieve SDG 7 and power a sustainable future for all of Tunisia
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4 mb-12">
            <button className="bg-energy-lime text-energy-dark px-10 py-4 rounded-xl font-bold text-lg hover:bg-white hover:scale-105 transition-all shadow-lg">
              Volunteer Today
            </button>
            <button className="border-2 border-energy-lime px-10 py-4 rounded-xl font-bold text-lg hover:bg-energy-lime hover:text-energy-dark hover:scale-105 transition-all">
              Contact Us
            </button>
          </div>

          <div className="flex flex-wrap justify-center gap-8 text-sm">
            <div className="flex items-center">
              <span className="text-energy-lime mr-2">✓</span>
              Certified Tunisian organization
            </div>
            <div className="flex items-center">
              <span className="text-energy-lime mr-2">✓</span>
              100% transparency
            </div>
            <div className="flex items-center">
              <span className="text-energy-lime mr-2">✓</span>
              Direct community impact
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}