'use client'

import { useState } from 'react'

interface MenuItem {
  name: string
  description: string
  price: string
  category: string
}

const menuItems: MenuItem[] = [
  {
    name: 'Pad Thai',
    description: 'Classic Thai stir-fried noodles with shrimp, tofu, peanuts, and lime',
    price: '$240',
    category: 'Noodles',
  },
  {
    name: 'Dragon Roll',
    description: 'Eel, cucumber, avocado topped with spicy tuna and eel sauce',
    price: '$280',
    category: 'Sushi',
  },
  {
    name: 'Korean BBQ Tacos',
    description: 'Fusion tacos with marinated bulgogi beef, kimchi slaw, and gochujang aioli',
    price: '$220',
    category: 'Fusion',
  },
  {
    name: 'Tom Yum Soup',
    description: 'Spicy and sour Thai soup with lemongrass, mushrooms, and prawns',
    price: '$180',
    category: 'Soups',
  },
  {
    name: 'Bao Buns',
    description: 'Steamed buns with pork belly, pickled vegetables, and hoisin sauce',
    price: '$160',
    category: 'Appetizers',
  },
  {
    name: 'Mango Sticky Rice',
    description: 'Sweet coconut sticky rice with fresh mango and sesame seeds',
    price: '$120',
    category: 'Desserts',
  },
]

export default function Home() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: '2',
    message: '',
  })
  const [status, setStatus] = useState<{
    type: 'success' | 'error' | 'loading' | null
    message: string
  }>({ type: null, message: '' })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus({ type: 'loading', message: '' })

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (response.ok) {
        setStatus({ type: 'success', message: 'Reservation request sent successfully! We will confirm shortly.' })
        setFormData({ name: '', email: '', phone: '', date: '', time: '', guests: '2', message: '' })
        setTimeout(() => {
          setStatus({ type: null, message: '' })
        }, 5000)
      } else {
        throw new Error(data.error || 'Failed to send reservation')
      }
    } catch (error) {
      setStatus({
        type: 'error',
        message:
          error instanceof Error
            ? error.message
            : 'Failed to send reservation. Please try again.',
      })
    }
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm shadow-md z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center">
              <h1 className="text-3xl font-bold text-primary">Mog Bistro</h1>
            </div>
            <div className="hidden md:flex space-x-8">
              <a href="#home" className="text-gray-700 hover:text-primary transition-colors font-medium">
                Home
              </a>
              <a href="#about" className="text-gray-700 hover:text-primary transition-colors font-medium">
                About
              </a>
              <a href="#menu" className="text-gray-700 hover:text-primary transition-colors font-medium">
                Menu
              </a>
              <a href="#location" className="text-gray-700 hover:text-primary transition-colors font-medium">
                Location
              </a>
              <a href="#reservations" className="text-gray-700 hover:text-primary transition-colors font-medium">
                Reservations
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-cream via-orange-50 to-red-50">
        <div className="absolute inset-0 bg-gradient-radial from-transparent via-transparent to-black/10"></div>
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <div className="mb-8 animate-fade-in">
            <h2 className="text-7xl md:text-8xl font-bold text-gray-900 mb-4 tracking-tight">
              Mog Bistro
            </h2>
            <div className="w-32 h-1 bg-primary mx-auto mb-6"></div>
            <p className="text-2xl md:text-3xl text-gray-700 font-light mb-8">
              Modern Asian Cuisine in the Heart of Mexico City
            </p>
            <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mb-12">
              Experience the perfect fusion of traditional Asian flavors with contemporary culinary artistry
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href="#reservations"
              className="bg-primary hover:bg-amber-600 text-white font-bold py-4 px-8 rounded-full transition-all transform hover:scale-105 shadow-lg text-lg"
            >
              Make a Reservation
            </a>
            <a
              href="#menu"
              className="bg-white hover:bg-gray-50 text-primary font-bold py-4 px-8 rounded-full transition-all transform hover:scale-105 shadow-lg text-lg border-2 border-primary"
            >
              View Menu
            </a>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <a href="#about" className="text-gray-600 hover:text-primary transition-colors">
            <i className="fas fa-chevron-down text-3xl"></i>
          </a>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-gray-900 mb-4">Our Story</h2>
            <div className="w-24 h-1 bg-primary mx-auto"></div>
          </div>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <p className="text-lg text-gray-700 leading-relaxed">
                Mog Bistro brings the vibrant flavors of Asia to Mexico City with a modern twist.
                Our chefs blend traditional cooking techniques with innovative presentations to create
                unforgettable dining experiences.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                From the bustling streets of Bangkok to the sophisticated sushi bars of Tokyo,
                our menu celebrates the diverse culinary landscape of Asia while incorporating
                fresh, local Mexican ingredients.
              </p>
              <div className="grid grid-cols-3 gap-6 pt-8">
                <div className="text-center">
                  <div className="text-4xl font-bold text-primary mb-2">5+</div>
                  <div className="text-gray-600 text-sm">Years Experience</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-primary mb-2">50+</div>
                  <div className="text-gray-600 text-sm">Menu Items</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-primary mb-2">10K+</div>
                  <div className="text-gray-600 text-sm">Happy Customers</div>
                </div>
              </div>
            </div>
            <div className="relative h-96 bg-gradient-to-br from-orange-100 to-red-100 rounded-2xl shadow-2xl overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center">
                <i className="fas fa-utensils text-9xl text-primary/20"></i>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
              <div className="absolute bottom-8 left-8 text-white">
                <p className="text-2xl font-bold">Authentic & Modern</p>
                <p className="text-lg">Asian Fusion Cuisine</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-gray-900 mb-4">Featured Menu</h2>
            <div className="w-24 h-1 bg-primary mx-auto mb-6"></div>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Discover our chef's signature dishes crafted with the finest ingredients
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {menuItems.map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300 group"
              >
                <div className="h-48 bg-gradient-to-br from-orange-200 to-red-200 relative overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <i className="fas fa-bowl-rice text-7xl text-white/40 group-hover:scale-110 transition-transform duration-300"></i>
                  </div>
                  <div className="absolute top-4 right-4 bg-primary text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {item.category}
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-2xl font-bold text-gray-900">{item.name}</h3>
                    <span className="text-xl font-bold text-primary">{item.price}</span>
                  </div>
                  <p className="text-gray-600 leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <button className="bg-primary hover:bg-amber-600 text-white font-bold py-3 px-8 rounded-full transition-all transform hover:scale-105 shadow-lg">
              View Full Menu
            </button>
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section id="location" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-gray-900 mb-4">Visit Us</h2>
            <div className="w-24 h-1 bg-primary mx-auto"></div>
          </div>
          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-8">
              <div className="flex items-start space-x-4">
                <div className="bg-primary/10 p-4 rounded-full">
                  <i className="fas fa-map-marker-alt text-2xl text-primary"></i>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Address</h3>
                  <p className="text-lg text-gray-600">
                    Mexico City, CDMX<br />
                    Mexico
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="bg-primary/10 p-4 rounded-full">
                  <i className="fas fa-clock text-2xl text-primary"></i>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Hours</h3>
                  <p className="text-lg text-gray-600">
                    Monday - Thursday: 1:00 PM - 10:00 PM<br />
                    Friday - Saturday: 1:00 PM - 11:00 PM<br />
                    Sunday: 1:00 PM - 9:00 PM
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="bg-primary/10 p-4 rounded-full">
                  <i className="fas fa-phone text-2xl text-primary"></i>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Contact</h3>
                  <p className="text-lg text-gray-600">
                    <a href="tel:+525555555555" className="hover:text-primary transition-colors">
                      +52 (55) 5555-5555
                    </a>
                    <br />
                    <a href="mailto:info@mogbistro.com" className="hover:text-primary transition-colors">
                      info@mogbistro.com
                    </a>
                  </p>
                </div>
              </div>
            </div>
            <div className="h-96 bg-gray-200 rounded-2xl shadow-xl overflow-hidden">
              <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-orange-100 to-red-100">
                <div className="text-center">
                  <i className="fas fa-map-location-dot text-9xl text-primary/30 mb-4"></i>
                  <p className="text-xl text-gray-600 font-medium">Map Coming Soon</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reservations Section */}
      <section id="reservations" className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-gray-900 mb-4">Make a Reservation</h2>
            <div className="w-24 h-1 bg-primary mx-auto mb-6"></div>
            <p className="text-xl text-gray-600">
              Book your table and experience the finest Asian cuisine
            </p>
          </div>
          <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-bold text-gray-700 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-primary focus:ring-0 outline-none transition text-gray-900"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-bold text-gray-700 mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-primary focus:ring-0 outline-none transition text-gray-900"
                    placeholder="john@example.com"
                  />
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="phone" className="block text-sm font-bold text-gray-700 mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-primary focus:ring-0 outline-none transition text-gray-900"
                    placeholder="+52 55 1234 5678"
                  />
                </div>
                <div>
                  <label htmlFor="guests" className="block text-sm font-bold text-gray-700 mb-2">
                    Number of Guests *
                  </label>
                  <select
                    id="guests"
                    required
                    value={formData.guests}
                    onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-primary focus:ring-0 outline-none transition text-gray-900"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                      <option key={num} value={num}>
                        {num} {num === 1 ? 'Guest' : 'Guests'}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="date" className="block text-sm font-bold text-gray-700 mb-2">
                    Date *
                  </label>
                  <input
                    type="date"
                    id="date"
                    required
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-primary focus:ring-0 outline-none transition text-gray-900"
                  />
                </div>
                <div>
                  <label htmlFor="time" className="block text-sm font-bold text-gray-700 mb-2">
                    Time *
                  </label>
                  <input
                    type="time"
                    id="time"
                    required
                    value={formData.time}
                    onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-primary focus:ring-0 outline-none transition text-gray-900"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-bold text-gray-700 mb-2">
                  Special Requests
                </label>
                <textarea
                  id="message"
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-primary focus:ring-0 outline-none transition text-gray-900"
                  placeholder="Any dietary restrictions, allergies, or special occasions we should know about..."
                />
              </div>
              {status.type && (
                <div
                  className={`p-4 rounded-lg text-center font-medium ${
                    status.type === 'success'
                      ? 'bg-green-100 text-green-800'
                      : status.type === 'error'
                      ? 'bg-red-100 text-red-800'
                      : 'bg-gray-100 text-gray-800'
                  }`}
                >
                  {status.message}
                </div>
              )}
              <button
                type="submit"
                disabled={status.type === 'loading'}
                className="w-full bg-primary hover:bg-amber-600 text-white font-bold py-4 px-8 rounded-lg transition-all transform hover:scale-105 shadow-lg text-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
              >
                {status.type === 'loading' ? (
                  <span className="flex items-center justify-center">
                    <i className="fas fa-spinner fa-spin mr-2"></i>
                    Sending...
                  </span>
                ) : (
                  'Book Now'
                )}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-2xl font-bold text-primary mb-4">Mog Bistro</h3>
              <p className="text-gray-400">
                Experience authentic Asian cuisine with a modern twist in the heart of Mexico City.
              </p>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li>
                  <a href="#about" className="text-gray-400 hover:text-primary transition-colors">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#menu" className="text-gray-400 hover:text-primary transition-colors">
                    Menu
                  </a>
                </li>
                <li>
                  <a href="#location" className="text-gray-400 hover:text-primary transition-colors">
                    Location
                  </a>
                </li>
                <li>
                  <a href="#reservations" className="text-gray-400 hover:text-primary transition-colors">
                    Reservations
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-4">Follow Us</h4>
              <div className="flex space-x-4">
                <a
                  href="#"
                  className="w-10 h-10 bg-gray-800 hover:bg-primary rounded-full flex items-center justify-center transition-colors"
                >
                  <i className="fab fa-facebook-f"></i>
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-gray-800 hover:bg-primary rounded-full flex items-center justify-center transition-colors"
                >
                  <i className="fab fa-instagram"></i>
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-gray-800 hover:bg-primary rounded-full flex items-center justify-center transition-colors"
                >
                  <i className="fab fa-twitter"></i>
                </a>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; 2025 Mog Bistro. All rights reserved. Built with passion in Mexico City.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
