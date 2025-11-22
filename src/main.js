import "./style.css"
import barbershopData from "./data.js"

// Format currency to IDR
const formatPrice = (price) => {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(price)
}

// Render stars for rating
const renderStars = (rating) => {
  return Array.from(
    { length: 5 },
    (_, i) => `<i class="fas fa-star ${i < rating ? "text-yellow-400" : "text-gray-300"}"></i>`,
  ).join("")
}

// Create Hero Section
const createHeroSection = () => {
  return `
    <section class="relative bg-gradient-to-r from-primary to-secondary text-white py-20">
      <div class="container mx-auto px-4">
        <div class="max-w-4xl mx-auto text-center">
          <h1 class="text-5xl md:text-6xl font-bold mb-4">
            <i class="fas fa-cut mr-3"></i>
            ${barbershopData.name}
          </h1>
          <p class="text-2xl mb-6">${barbershopData.tagline}</p>
          <p class="text-lg mb-8 opacity-90">${barbershopData.description}</p>
          <div class="flex flex-wrap justify-center gap-4">
            <a href="#services" class="btn-primary inline-block px-8 py-3 text-lg">
              <i class="fas fa-list mr-2"></i>Lihat Layanan
            </a>
            <a href="${barbershopData.contact.mapsUrl}" target="_blank" 
               class="bg-white text-primary hover:bg-gray-100 font-bold py-3 px-8 rounded transition-colors inline-block text-lg">
              <i class="fas fa-map-marker-alt mr-2"></i>Lokasi Kami
            </a>
          </div>
        </div>
      </div>
    </section>
  `
}

// Create Features Section
const createFeaturesSection = () => {
  return `
    <section class="py-16 bg-white">
      <div class="container mx-auto px-4">
        <h2 class="text-4xl font-bold text-center mb-12 text-gray-800">
          <i class="fas fa-award mr-3 text-primary"></i>Mengapa Memilih Kami?
        </h2>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          ${barbershopData.features
            .map(
              (feature) => `
            <div class="text-center p-6 rounded-lg hover:shadow-lg transition-shadow">
              <div class="text-5xl text-primary mb-4">
                <i class="fas ${feature.icon}"></i>
              </div>
              <h3 class="text-xl font-bold mb-2 text-gray-800">${feature.title}</h3>
              <p class="text-gray-600">${feature.description}</p>
            </div>
          `,
            )
            .join("")}
        </div>
      </div>
    </section>
  `
}

// Create Services Section
const createServicesSection = () => {
  return `
    <section id="services" class="py-16 bg-gray-50">
      <div class="container mx-auto px-4">
        <h2 class="text-4xl font-bold text-center mb-4 text-gray-800">
          <i class="fas fa-scissors mr-3 text-primary"></i>Layanan Kami
        </h2>
        <p class="text-center text-gray-600 mb-12 text-lg">Pilih layanan yang sesuai dengan kebutuhan Anda</p>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          ${barbershopData.services
            .map(
              (service) => `
            <div class="card p-6 hover:shadow-xl transition-shadow">
              <div class="flex items-start">
                <div class="text-3xl text-primary mr-4">
                  <i class="fas ${service.icon}"></i>
                </div>
                <div class="flex-1">
                  <h3 class="text-xl font-bold mb-2 text-gray-800">${service.name}</h3>
                  <p class="text-gray-600 mb-3">${service.description}</p>
                  <div class="text-2xl font-bold text-primary">
                    ${service.priceNote ? `<span class="text-sm font-normal">${service.priceNote}</span> ` : ""}
                    ${formatPrice(service.price)}
                  </div>
                </div>
              </div>
            </div>
          `,
            )
            .join("")}
        </div>
        <div class="mt-8 text-center">
          <p class="text-sm text-gray-500 italic">
            <i class="fas fa-info-circle mr-2"></i>
            "DUDUK ANTENG, PULANG GANTENG, DUDUK MANIS, PULANG KLINIK"
          </p>
        </div>
      </div>
    </section>
  `
}

// Create Gallery Section
const createGallerySection = () => {
  return `
    <section id="gallery" class="py-16 bg-white">
      <div class="container mx-auto px-4">
        <h2 class="text-4xl font-bold text-center mb-12 text-gray-800">
          <i class="fas fa-images mr-3 text-primary"></i>Galeri
        </h2>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          ${barbershopData.gallery
            .map(
              (image) => `
            <div class="card overflow-hidden group cursor-pointer" onclick="openModal('${image.src}')">
              <img src="${image.src}" alt="${image.alt}" 
                   class="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300" />
              <div class="p-4">
                <h3 class="text-lg font-semibold text-gray-800">${image.title}</h3>
              </div>
            </div>
          `,
            )
            .join("")}
        </div>
      </div>
    </section>
    
    <!-- Modal for image preview -->
    <div id="imageModal" class="hidden fixed inset-0 bg-black bg-opacity-75 z-50 flex items-center justify-center p-4" onclick="closeModal()">
      <div class="relative max-w-4xl max-h-full">
        <button class="absolute top-4 right-4 text-white text-4xl hover:text-gray-300" onclick="closeModal()">
          <i class="fas fa-times"></i>
        </button>
        <img id="modalImage" src="/placeholder.svg" alt="" class="max-w-full max-h-screen object-contain" />
      </div>
    </div>
  `
}

// Create Reviews Section
const createReviewsSection = () => {
  return `
    <section id="reviews" class="py-16 bg-gray-50">
      <div class="container mx-auto px-4">
        <h2 class="text-4xl font-bold text-center mb-12 text-gray-800">
          <i class="fas fa-comments mr-3 text-primary"></i>Ulasan Pelanggan
        </h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          ${barbershopData.reviews
            .map(
              (review) => `
            <div class="card p-6">
              <div class="flex items-center mb-4">
                <div class="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white text-xl font-bold mr-3">
                  ${review.author[0]}
                </div>
                <div>
                  <h4 class="font-bold text-gray-800">${review.author}</h4>
                  <div class="text-sm">
                    ${renderStars(review.rating)}
                  </div>
                </div>
              </div>
              <p class="text-gray-600 italic">"${review.text}"</p>
            </div>
          `,
            )
            .join("")}
        </div>
      </div>
    </section>
  `
}

// Create Contact Section
const createContactSection = () => {
  return `
    <section id="contact" class="py-16 bg-white">
      <div class="container mx-auto px-4">
        <h2 class="text-4xl font-bold text-center mb-12 text-gray-800">
          <i class="fas fa-map-marker-alt mr-3 text-primary"></i>Lokasi & Kontak
        </h2>
        <div class="max-w-4xl mx-auto">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div class="card p-8">
              <h3 class="text-2xl font-bold mb-6 text-gray-800">
                <i class="fas fa-clock mr-2 text-primary"></i>Jam Operasional
              </h3>
              <div class="space-y-3 text-lg">
                <div class="flex items-center">
                  <i class="fas fa-calendar-week w-8 text-primary"></i>
                  <span class="font-semibold mr-2">Senin - Minggu:</span>
                  <span class="text-gray-600">${barbershopData.hours.weekdays}</span>
                </div>
                <p class="text-green-600 font-semibold mt-4">
                  <i class="fas fa-check-circle mr-2"></i>${barbershopData.hours.description}
                </p>
              </div>
            </div>
            
            <div class="card p-8">
              <h3 class="text-2xl font-bold mb-6 text-gray-800">
                <i class="fas fa-info-circle mr-2 text-primary"></i>Informasi Kontak
              </h3>
              <div class="space-y-4 text-lg">
                <a href="${barbershopData.contact.mapsUrl}" target="_blank" 
                   class="flex items-start hover:text-primary transition-colors group">
                  <i class="fas fa-map-marker-alt w-8 text-primary group-hover:scale-110 transition-transform"></i>
                  <span class="text-gray-600 group-hover:text-primary">
                    Lihat Lokasi di Google Maps
                  </span>
                </a>
              </div>
            </div>
          </div>
          
          <div class="mt-8 text-center">
            <a href="${barbershopData.contact.mapsUrl}" target="_blank" 
               class="btn-primary inline-block px-8 py-4 text-lg">
              <i class="fas fa-directions mr-2"></i>Dapatkan Petunjuk Arah
            </a>
          </div>
        </div>
      </div>
    </section>
  `
}

// Create Footer
const createFooter = () => {
  return `
    <footer class="bg-gray-800 text-white py-8">
      <div class="container mx-auto px-4 text-center">
        <h3 class="text-2xl font-bold mb-2">${barbershopData.name}</h3>
        <p class="mb-4 text-gray-300">${barbershopData.tagline}</p>
        <div class="flex justify-center space-x-6 mb-4">
          <a href="${barbershopData.contact.mapsUrl}" target="_blank" class="hover:text-primary transition-colors">
            <i class="fab fa-google text-2xl"></i>
          </a>
        </div>
        <p class="text-sm text-gray-400">&copy; ${new Date().getFullYear()} ${barbershopData.name}. All rights reserved.</p>
      </div>
    </footer>
  `
}

// Create Navigation
const createNavigation = () => {
  return `
    <nav class="bg-white shadow-md sticky top-0 z-40">
      <div class="container mx-auto px-4">
        <div class="flex items-center justify-between h-16">
          <div class="flex items-center">
            <a href="#" class="text-2xl font-bold text-primary">
              <i class="fas fa-cut mr-2"></i>${barbershopData.name}
            </a>
          </div>
          <div class="hidden md:flex space-x-8">
            <a href="#" class="text-gray-700 hover:text-primary transition-colors">Home</a>
            <a href="#services" class="text-gray-700 hover:text-primary transition-colors">Layanan</a>
            <a href="#gallery" class="text-gray-700 hover:text-primary transition-colors">Galeri</a>
            <a href="#reviews" class="text-gray-700 hover:text-primary transition-colors">Ulasan</a>
            <a href="#contact" class="text-gray-700 hover:text-primary transition-colors">Kontak</a>
          </div>
          <button id="mobileMenuBtn" class="md:hidden text-gray-700 text-2xl">
            <i class="fas fa-bars"></i>
          </button>
        </div>
      </div>
      <div id="mobileMenu" class="hidden md:hidden bg-white border-t">
        <div class="container mx-auto px-4 py-4 space-y-3">
          <a href="#" class="block text-gray-700 hover:text-primary transition-colors">Home</a>
          <a href="#services" class="block text-gray-700 hover:text-primary transition-colors">Layanan</a>
          <a href="#gallery" class="block text-gray-700 hover:text-primary transition-colors">Galeri</a>
          <a href="#reviews" class="block text-gray-700 hover:text-primary transition-colors">Ulasan</a>
          <a href="#contact" class="block text-gray-700 hover:text-primary transition-colors">Kontak</a>
        </div>
      </div>
    </nav>
  `
}

// Initialize the app
const initApp = () => {
  const app = document.querySelector("#app")

  app.innerHTML = `
    ${createNavigation()}
    <main>
      ${createHeroSection()}
      ${createFeaturesSection()}
      ${createServicesSection()}
      ${createGallerySection()}
      ${createReviewsSection()}
      ${createContactSection()}
    </main>
    ${createFooter()}
  `

  // Mobile menu toggle
  const mobileMenuBtn = document.getElementById("mobileMenuBtn")
  const mobileMenu = document.getElementById("mobileMenu")

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener("click", () => {
      mobileMenu.classList.toggle("hidden")
    })
  }

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const href = this.getAttribute("href")
      if (href !== "#") {
        e.preventDefault()
        const target = document.querySelector(href)
        if (target) {
          target.scrollIntoView({
            behavior: "smooth",
            block: "start",
          })
          // Close mobile menu if open
          if (mobileMenu) {
            mobileMenu.classList.add("hidden")
          }
        }
      }
    })
  })
}

// Modal functions for gallery
window.openModal = (imageSrc) => {
  const modal = document.getElementById("imageModal")
  const modalImage = document.getElementById("modalImage")
  if (modal && modalImage) {
    modalImage.src = imageSrc
    modal.classList.remove("hidden")
  }
}

window.closeModal = () => {
  const modal = document.getElementById("imageModal")
  if (modal) {
    modal.classList.add("hidden")
  }
}

// Run the app
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initApp)
} else {
  initApp()
}
