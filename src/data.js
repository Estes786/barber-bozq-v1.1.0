// Data untuk Barber BOZQ
export const barbershopData = {
  name: "BARBER BOZQ",
  tagline: "Barbershop Profesional",
  description: "Barber BOZQ menyediakan layanan potong rambut profesional dengan hasil terbaik. Kami melayani pria, wanita, dan anak-anak dengan berbagai gaya rambut modern.",
  
  contact: {
    phone: "-",
    address: "Lokasi Barbershop",
    mapsUrl: "https://maps.app.goo.gl/rTZuASkrYJXhrSd59"
  },
  
  hours: {
    weekdays: "09:00 - 21:00",
    weekend: "09:00 - 21:00",
    description: "Buka Setiap Hari"
  },
  
  services: [
    {
      id: 1,
      name: "Cukur Dewasa & Remaja",
      price: 18000,
      description: "Potong rambut untuk dewasa dan remaja",
      icon: "fa-scissors"
    },
    {
      id: 2,
      name: "Cukur Balita (1-5 Tahun)",
      price: 18000,
      description: "Potong rambut khusus balita usia 1-5 tahun",
      icon: "fa-child"
    },
    {
      id: 3,
      name: "Cukur Anak (6-10 Tahun)",
      price: 25000,
      description: "Potong rambut untuk anak usia 6-10 tahun",
      icon: "fa-user"
    },
    {
      id: 4,
      name: "Cukur & Keramas (Lengkap)",
      price: 25000,
      description: "Paket lengkap potong rambut dan keramas",
      icon: "fa-shower"
    },
    {
      id: 5,
      name: "Keramas & Tonic/Pomade",
      price: 10000,
      description: "Keramas dengan tonic atau pomade",
      icon: "fa-spray-can"
    },
    {
      id: 6,
      name: "Kumis dan Jenggot",
      price: 10000,
      description: "Rapikan kumis dan jenggot",
      icon: "fa-mustache"
    },
    {
      id: 7,
      name: "Semir Rambut",
      price: 50000,
      description: "Pewarnaan rambut profesional",
      icon: "fa-palette"
    },
    {
      id: 8,
      name: "Semir & Bleaching Rambut",
      price: 150000,
      priceNote: "Mulai dari",
      description: "Pewarnaan dan bleaching rambut",
      icon: "fa-magic"
    },
    {
      id: 9,
      name: "Hairlight Rambut",
      price: 150000,
      priceNote: "Mulai dari",
      description: "Highlight rambut untuk tampilan modern",
      icon: "fa-star"
    }
  ],
  
  gallery: [
    {
      id: 1,
      src: "/price-list.jpg",
      alt: "Daftar Harga Barber BOZQ",
      title: "Daftar Harga"
    },
    {
      id: 2,
      src: "/haircut-result.jpg",
      alt: "Hasil Potongan Rambut",
      title: "Hasil Potongan 1"
    },
    {
      id: 3,
      src: "/haircut-result2.jpg",
      alt: "Hasil Potongan Rambut",
      title: "Hasil Potongan 2"
    }
  ],
  
  reviews: [
    {
      id: 1,
      author: "Customer 1",
      rating: 5,
      text: "Pelayanan sangat memuaskan, hasil potongan rapi dan sesuai keinginan!",
      date: "2024-01"
    },
    {
      id: 2,
      author: "Customer 2",
      rating: 5,
      text: "Harga terjangkau, pelayanan ramah, tempat bersih. Recommended!",
      date: "2024-01"
    },
    {
      id: 3,
      author: "Customer 3",
      rating: 5,
      text: "Barbernya skilled, hasil selalu memuaskan. Langganan di sini!",
      date: "2024-01"
    }
  ],
  
  features: [
    {
      icon: "fa-scissors",
      title: "Profesional",
      description: "Barber berpengalaman dan terampil"
    },
    {
      icon: "fa-clock",
      title: "Buka Setiap Hari",
      description: "Melayani Senin - Minggu"
    },
    {
      icon: "fa-money-bill",
      title: "Harga Terjangkau",
      description: "Kualitas terbaik dengan harga bersahabat"
    },
    {
      icon: "fa-home",
      title: "Tempat Nyaman",
      description: "Suasana barbershop yang nyaman dan bersih"
    }
  ]
};

export default barbershopData;
