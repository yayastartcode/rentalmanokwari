import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCar,
  faUsers,
  faGasPump,
  faCog,
  faPhone,
  faEnvelope,
  faMapMarkerAlt,
  faChevronLeft,
  faChevronRight,
} from "@fortawesome/free-solid-svg-icons";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";

function App() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const whatsappNumber = "6282238200087";

  const cars = [
    {
      id: 1,
      name: "Toyota Avanza",
      seats: 7,
      transmission: "Manual",
      fuel: "Bensin",
      price: "Rp 800.000  All in",
      image: "/images/avanza.jpg",
    },
    {
      id: 2,
      name: "Innova Reborn",
      seats: 7,
      transmission: "Manual",
      fuel: "Bensin",
      price: "Rp 1.300.000 All in",
      image: "/images/inova.webp",
    },
    {
      id: 3,
      name: "New Terios",
      seats: 5,
      transmission: "Automatic",
      fuel: "Bensin",
      price: "Rp 900.000 All in",
      image: "/images/newterios.webp",
    },
    {
      id: 4,
      name: "Toyota Hilux 4WD",
      seats: 4,
      transmission: "Automatic",
      fuel: "Diesel",
      price: "Rp 2.000.000 All in",
      image: "/images/hilux.webp",
    },
    {
      id: 5,
      name: "Toyota Fortuner",
      seats: 7,
      transmission: "Automatic",
      fuel: "Diesel",
      price: "Rp 3.000.000 All in",
      image: "/images/fortunerz.jpg",
    },
    {
      id: 6,
      name: "Hiace",
      seats: 14,
      transmission: "Manual",
      fuel: "Bensin",
      price: "Rp 5.000.000 All in",
      image: "/images/hiace.png",
    },
    {
      id: 7,
      name: "Alphard",
      seats: 14,
      transmission: "Matic",
      fuel: "Bensin",
      price: "Rp 9.000.000 All in",
      image: "/images/alp.png",
    },
  ];

  const galleryImages = [
    "/images/alp.png",
    "/images/hiace.png",
    "/images/fortunerz.jpg",
    "/images/hilux.webp",
    "/images/avanza.jpg",
    "/images/inova.webp",
  ];

  const handleBooking = (carName) => {
    const message = `Halo, saya tertarik untuk menyewa ${carName}. Mohon informasi lebih lanjut.`;
    window.open(
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  };

  const handleContact = () => {
    const message = `Halo, saya ingin bertanya tentang layanan rental mobil Anda.`;
    window.open(
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % galleryImages.length);
  };

  const prevImage = () => {
    setCurrentImageIndex(
      (prev) => (prev - 1 + galleryImages.length) % galleryImages.length
    );
  };

  useEffect(() => {
    const interval = setInterval(() => {
      nextImage();
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* Header Section */}
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="fixed top-0 left-0 right-0 z-50 bg-black shadow-md"
      >
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-center">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center justify-center"
            >
              <img
                src="/images/lgmw.jpeg"
                alt="Manokwari Rent Car Logo"
                className="w-[300px] h-[150px] object-contain"
              />
            </motion.div>
          </div>
        </div>
      </motion.header>

      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
      >
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=1920&h=1080&fit=crop)",
          }}
        ></div>
        <div className="absolute inset-0 bg-black opacity-50"></div>
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative z-10 text-center px-4"
        >
          <h2 className="text-5xl md:text-7xl font-bold text-white mb-6">
            Solusi Sewa Mobil Terpercaya
          </h2>
          <p className="text-2xl md:text-3xl text-white mb-8">
            Nikmati perjalanan Anda dengan armada terbaik kami
          </p>
          <motion.a
            href="#cars"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block bg-blue-600 text-white px-8 py-4 rounded-full text-xl font-semibold hover:bg-blue-700 transition-colors"
          >
            Lihat Mobil Kami
          </motion.a>
        </motion.div>
      </motion.section>

      {/* Cars Section */}
      <section id="cars" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-bold text-gray-800 mb-4">
              Pilihan Mobil Kami
            </h2>
            <p className="text-xl text-gray-600">
              Berbagai pilihan mobil untuk kebutuhan Anda
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {cars.map((car, index) => (
              <motion.div
                key={car.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow"
              >
                <div className="h-80 bg-gray-200 overflow-hidden">
                  <img
                    src={car.image}
                    alt={car.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-gray-800 mb-4">
                    {car.name}
                  </h3>
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center text-gray-600">
                      <FontAwesomeIcon icon={faUsers} className="w-5 mr-3" />
                      <span>{car.seats} Penumpang</span>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <FontAwesomeIcon icon={faCog} className="w-5 mr-3" />
                      <span>{car.transmission}</span>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <FontAwesomeIcon icon={faGasPump} className="w-5 mr-3" />
                      <span>{car.fuel}</span>
                    </div>
                  </div>
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div className="flex-shrink-0">
                      <p className="text-sm text-gray-500">Harga per hari</p>
                      <p className="text-2xl font-bold text-blue-600">
                        {car.price}
                      </p>
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleBooking(car.name)}
                      className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-full font-semibold flex items-center gap-2 transition-colors whitespace-nowrap flex-shrink-0"
                    >
                      <FontAwesomeIcon icon={faWhatsapp} />
                      Booking
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-20 bg-gray-800">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-bold text-white mb-4">Galeri Foto</h2>
            <p className="text-xl text-gray-300">
              Dokumentasi armada dan layanan kami
            </p>
          </motion.div>

          <div className="relative max-w-5xl mx-auto">
            <motion.div
              key={currentImageIndex}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5 }}
              className="relative h-96 rounded-2xl overflow-hidden"
            >
              <img
                src={galleryImages[currentImageIndex]}
                alt={`Gallery ${currentImageIndex + 1}`}
                className="w-full h-full object-cover"
              />
            </motion.div>

            <button
              onClick={prevImage}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-white bg-opacity-50 hover:bg-opacity-75 text-gray-800 w-12 h-12 rounded-full flex items-center justify-center transition-all"
            >
              <FontAwesomeIcon icon={faChevronLeft} />
            </button>
            <button
              onClick={nextImage}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-white bg-opacity-50 hover:bg-opacity-75 text-gray-800 w-12 h-12 rounded-full flex items-center justify-center transition-all"
            >
              <FontAwesomeIcon icon={faChevronRight} />
            </button>

            <div className="flex justify-center gap-2 mt-6">
              {galleryImages.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`w-3 h-3 rounded-full transition-all ${
                    index === currentImageIndex ? "bg-white w-8" : "bg-gray-500"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-blue-600">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-bold text-white mb-4">Hubungi Kami</h2>
            <p className="text-xl text-blue-100">
              Kami siap melayani Anda 24/7
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto bg-white rounded-2xl p-8 shadow-2xl"
          >
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <div className="text-center">
                <FontAwesomeIcon
                  icon={faPhone}
                  className="text-blue-600 text-4xl mb-3"
                />
                <h3 className="font-semibold text-gray-800 mb-2">Telepon</h3>
                <p className="text-gray-600">082238200087</p>
              </div>
              <div className="text-center">
                <FontAwesomeIcon
                  icon={faEnvelope}
                  className="text-blue-600 text-4xl mb-3"
                />
                <h3 className="font-semibold text-gray-800 mb-2">Email</h3>
                <p className="text-gray-600">Adip81812@gmail.com</p>
              </div>
              <div className="text-center">
                <FontAwesomeIcon
                  icon={faMapMarkerAlt}
                  className="text-blue-600 text-4xl mb-3"
                />
                <h3 className="font-semibold text-gray-800 mb-2">Alamat</h3>
                <p className="text-gray-600">Manokwari, Papua Barat</p>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleContact}
              className="w-full bg-green-500 hover:bg-green-600 text-white py-4 rounded-full text-xl font-semibold flex items-center justify-center gap-3 transition-colors"
            >
              <FontAwesomeIcon icon={faWhatsapp} className="text-2xl" />
              Chat via WhatsApp
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-2xl font-bold mb-4">Manokwari Rent Car</h3>
              <p className="text-gray-400">
                Penyedia jasa rental mobil terpercaya di Manokwari dengan armada
                lengkap dan harga terjangkau.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4">Layanan</h3>
              <ul className="space-y-2 text-gray-400">
                <li>Rental Harian</li>
                <li>Rental Mingguan</li>
                <li>Rental Bulanan</li>
                <li>Dengan / Tanpa Sopir</li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4">Kontak</h3>
              <ul className="space-y-2 text-gray-400">
                <li className="flex items-center gap-2">
                  <FontAwesomeIcon icon={faPhone} />
                  +62 82238200087
                </li>
                <li className="flex items-center gap-2">
                  <FontAwesomeIcon icon={faEnvelope} />
                  adip81812@gmail.com
                </li>
                <li className="flex items-center gap-2">
                  <FontAwesomeIcon icon={faMapMarkerAlt} />
                  Manokwari, Papua Barat
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Manokwari Rent Car. Semua hak dilindungi.</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <motion.a
        href={`https://wa.me/${whatsappNumber}`}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, delay: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-8 right-8 z-50 bg-green-500 hover:bg-green-600 text-white w-16 h-16 rounded-full flex items-center justify-center shadow-2xl transition-colors"
      >
        <FontAwesomeIcon icon={faWhatsapp} className="text-3xl" />
      </motion.a>
    </div>
  );
}

export default App;
