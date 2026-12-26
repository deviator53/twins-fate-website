import Link from 'next/link'
import type { Metadata } from 'next'
import { getSettings } from '@/lib/settings'
import { PageBanner } from '@/components/PageBanner'

export const dynamic = 'force-dynamic'
export const metadata: Metadata = { title: 'About us' }

export default async function AboutPage() {
  const settings = await getSettings()

  return (
    <div className="min-h-screen bg-gray-50">
      <PageBanner
        eyebrow="ABOUT US"
        title="Real Estate for Business"
        subtitle="Professional selection, acquisition, sale and management of properties for your business."
      />

      {/* About Us Section */}
      <section className="py-12 md:py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-start">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4 md:mb-6">About Us</h2>
              <div className="prose prose-gray max-w-none text-gray-700 leading-relaxed text-sm md:text-base">
                <p>
                  Business Alliance is a federal network of commercial real estate agencies. We have
                  been operating since 2015 and help companies – from startups to large businesses –
                  find, buy and sell real estate.
                </p>
                <p className="mt-4">
                  We are competent in all stages of transactions. Our team takes care of the search,
                  negotiations, legal verification, and transaction support until the contract is
                  signed.
                </p>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4 md:gap-8">
              <div className="text-center">
                <p className="text-4xl md:text-5xl font-bold text-navy mb-1 md:mb-2">10+</p>
                <p className="text-xs md:text-sm text-gray-600">years in the market</p>
              </div>
              <div className="text-center">
                <p className="text-4xl md:text-5xl font-bold text-navy mb-1 md:mb-2">1000+</p>
                <p className="text-xs md:text-sm text-gray-600">successful deals</p>
              </div>
              <div className="text-center">
                <p className="text-4xl md:text-5xl font-bold text-navy mb-1 md:mb-2">4000+</p>
                <p className="text-xs md:text-sm text-gray-600">satisfied customers</p>
              </div>
              <div className="text-center">
                <p className="text-4xl md:text-5xl font-bold text-navy mb-1 md:mb-2">95%</p>
                <p className="text-xs md:text-sm text-gray-600">customer satisfaction</p>
              </div>
            </div>
          </div>

          {/* Logo/Partner Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-8 mt-12 md:mt-16 pt-12 md:pt-16 border-t border-gray-200">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={i}
                className="flex items-center justify-center p-3 md:p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 md:w-6 md:h-6 bg-navy rounded-full flex items-center justify-center">
                    <span className="text-white text-[10px] md:text-xs font-bold">★</span>
                  </div>
                  <span className="text-xs md:text-sm font-semibold text-gray-700">Logo/team</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Property Catalog Section */}
      <section className="py-12 md:py-20 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mb-8 md:mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-navy mb-2 md:mb-4">
              Property Catalog
            </h2>
            <p className="text-sm md:text-base text-gray-600">
              A wide selection of real estate for your business
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
            {/* Office Spaces Card */}
            <Link
              href="/properties?segment=office"
              className="group relative overflow-hidden rounded-2xl aspect-[4/5] shadow-lg hover:shadow-2xl transition-all"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-900 to-blue-700">
                <div className="absolute inset-0 opacity-20 flex items-center justify-center">
                  <div className="text-6xl md:text-9xl">🏢</div>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6 bg-gradient-to-t from-black/60 to-transparent">
                <h3 className="text-white text-xl md:text-2xl font-bold mb-1 md:mb-2">
                  Office spaces
                </h3>
                <p className="text-white/80 text-xs md:text-sm">4000+ properties</p>
              </div>
            </Link>

            {/* Warehouse Spaces Card */}
            <Link
              href="/properties?segment=warehouse"
              className="group relative overflow-hidden rounded-2xl aspect-[4/5] shadow-lg hover:shadow-2xl transition-all"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-gray-600">
                <div className="absolute inset-0 opacity-20 flex items-center justify-center">
                  <div className="text-6xl md:text-9xl">🏭</div>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6 bg-gradient-to-t from-black/60 to-transparent">
                <h3 className="text-white text-xl md:text-2xl font-bold mb-1 md:mb-2">
                  Warehouse spaces
                </h3>
                <p className="text-white/80 text-xs md:text-sm">1500+ properties</p>
              </div>
            </Link>

            {/* Land Plots Card */}
            <Link
              href="/properties?segment=land"
              className="group relative overflow-hidden rounded-2xl aspect-[4/5] shadow-lg hover:shadow-2xl transition-all"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-green-800 to-green-600">
                <div className="absolute inset-0 opacity-20 flex items-center justify-center">
                  <div className="text-6xl md:text-9xl">🌍</div>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6 bg-gradient-to-t from-black/60 to-transparent">
                <h3 className="text-white text-xl md:text-2xl font-bold mb-1 md:mb-2">
                  Land plots
                </h3>
                <p className="text-white/80 text-xs md:text-sm">2000+ properties</p>
              </div>
            </Link>
          </div>

          {/* Navigation Dots */}
          <div className="flex justify-center gap-3 mt-6 md:mt-8">
            <button className="w-3 h-3 rounded-full bg-gray-300 hover:bg-gray-400 transition-colors" />
            <button className="w-3 h-3 rounded-full bg-navy" />
          </div>
        </div>
      </section>

      {/* How We Work Section */}
      <section className="py-12 md:py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mb-8 md:mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-navy mb-2 md:mb-4">How we work</h2>
            <p className="text-sm md:text-base text-gray-600">
              We have made the process of working with us as simple and transparent as possible
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center">
            {/* Left Side - Image */}
            <div className="relative order-2 lg:order-1">
              <div className="rounded-2xl overflow-hidden shadow-2xl aspect-[4/5] bg-gradient-to-br from-gray-100 to-gray-300">
                <div className="absolute inset-0 flex items-center justify-center opacity-30">
                  <div className="text-6xl md:text-9xl">🏢</div>
                </div>
                <div className="absolute top-6 right-6 md:top-8 md:right-8 bg-white/90 backdrop-blur-sm px-4 py-3 md:px-6 md:py-4 rounded-xl shadow-lg">
                  <p className="text-xs md:text-sm font-semibold text-gray-700">Business</p>
                  <p className="text-[10px] md:text-xs text-gray-600 mt-1">Entrepreneur</p>
                </div>
              </div>
            </div>

            {/* Right Side - Steps */}
            <div className="space-y-6 md:space-y-8 order-1 lg:order-2">
              {/* Step 1 */}
              <div className="flex gap-3 md:gap-4">
                <div className="flex-shrink-0 w-10 h-10 md:w-12 md:h-12 bg-black text-white rounded-full flex items-center justify-center font-bold text-base md:text-lg">
                  1
                </div>
                <div>
                  <h3 className="text-lg md:text-xl font-bold text-navy mb-1 md:mb-2">
                    Free consultation
                  </h3>
                  <p className="text-sm md:text-base text-gray-600">
                    Consultation and needs analysis. At this stage, we determine what type of
                    property you need.
                  </p>
                </div>
              </div>

              {/* Step 2 */}
              <div className="flex gap-3 md:gap-4">
                <div className="flex-shrink-0 w-10 h-10 md:w-12 md:h-12 bg-black text-white rounded-full flex items-center justify-center font-bold text-base md:text-lg">
                  2
                </div>
                <div>
                  <h3 className="text-lg md:text-xl font-bold text-navy mb-1 md:mb-2">
                    Search and selection of properties
                  </h3>
                  <p className="text-sm md:text-base text-gray-600">
                    We use only verified properties that match your requirements.
                  </p>
                </div>
              </div>

              {/* Step 3 */}
              <div className="flex gap-3 md:gap-4">
                <div className="flex-shrink-0 w-10 h-10 md:w-12 md:h-12 bg-black text-white rounded-full flex items-center justify-center font-bold text-base md:text-lg">
                  3
                </div>
                <div>
                  <h3 className="text-lg md:text-xl font-bold text-navy mb-1 md:mb-2">
                    Property viewing and assessment
                  </h3>
                  <p className="text-sm md:text-base text-gray-600">
                    We arrange property viewings and provide a complete consultation overview.
                  </p>
                </div>
              </div>

              {/* Step 4 */}
              <div className="flex gap-3 md:gap-4">
                <div className="flex-shrink-0 w-10 h-10 md:w-12 md:h-12 bg-black text-white rounded-full flex items-center justify-center font-bold text-base md:text-lg">
                  4
                </div>
                <div>
                  <h3 className="text-lg md:text-xl font-bold text-navy mb-1 md:mb-2">
                    Document verification and preparation
                  </h3>
                  <p className="text-sm md:text-base text-gray-600">
                    We conduct a comprehensive review of all documents and conveyancing rights.
                  </p>
                </div>
              </div>

              {/* Step 5 */}
              <div className="flex gap-3 md:gap-4">
                <div className="flex-shrink-0 w-10 h-10 md:w-12 md:h-12 bg-black text-white rounded-full flex items-center justify-center font-bold text-base md:text-lg">
                  5
                </div>
                <div>
                  <h3 className="text-lg md:text-xl font-bold text-navy mb-1 md:mb-2">
                    Transaction support
                  </h3>
                  <p className="text-sm md:text-base text-gray-600">
                    We provide support in concluding the contract and accompany you at all stages.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 md:py-20 bg-navy">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 md:mb-6">
            Ready to get started?
          </h2>
          <p className="text-white/80 text-sm md:text-base mb-6 md:mb-8 max-w-2xl mx-auto">
            Contact us today to discuss your real estate needs and discover how we can help your
            business grow.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-sky hover:bg-sky-dark text-white font-bold px-6 py-3 md:px-8 md:py-4 rounded-lg transition-colors text-sm md:text-base"
          >
            Get in touch
          </Link>
        </div>
      </section>
    </div>
  )
}
