import { useState, useEffect, createContext, useContext, useRef } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'

// Theme Context
const ThemeContext = createContext()

function ThemeProvider({ children }) {
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('theme')
      return saved === 'dark'
    }
    return false
  })

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark')
      localStorage.setItem('theme', 'dark')
    } else {
      document.documentElement.classList.remove('dark')
      localStorage.setItem('theme', 'light')
    }
  }, [isDark])

  return (
    <ThemeContext.Provider value={{ isDark, setIsDark, toggleTheme: () => setIsDark(!isDark) }}>
      {children}
    </ThemeContext.Provider>
  )
}

function useTheme() {
  return useContext(ThemeContext)
}

// Sparkle cursor effect
function SparkleEffect() {
  useEffect(() => {
    const createSparkle = (e) => {
      const sparkle = document.createElement('div')
      sparkle.className = 'sparkle'
      sparkle.style.left = e.clientX - 5 + 'px'
      sparkle.style.top = e.clientY - 5 + 'px'
      document.body.appendChild(sparkle)
      setTimeout(() => sparkle.remove(), 1000)
    }

    let throttle = false
    const handleMouseMove = (e) => {
      if (throttle) return
      throttle = true
      setTimeout(() => { throttle = false }, 50)
      if (Math.random() > 0.7) createSparkle(e)
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return null
}

// Animated section wrapper
function AnimatedSection({ children, className = '', delay = 0 }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

// Checkmark Icon
function CheckIcon({ className = "w-5 h-5" }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 20 20">
      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
    </svg>
  )
}

// Shield Icon
function ShieldIcon({ className = "w-5 h-5" }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 20 20">
      <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
    </svg>
  )
}

// Header Component
function Header() {
  const { isDark, toggleTheme } = useTheme()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'shadow-lg' : ''
      }`}
      style={{
        backgroundColor: scrolled
          ? (isDark ? 'rgba(14, 14, 17, 0.95)' : 'rgba(255, 255, 255, 0.95)')
          : 'transparent',
        backdropFilter: scrolled ? 'blur(10px)' : 'none'
      }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-24">
          <a href="#" className="flex-shrink-0">
            <img src="/logo.png" alt="The Classiest Cleaners" className="h-16 md:h-20 w-auto" />
          </a>

          <nav className="hidden md:flex items-center gap-8">
            {['Services', 'About', 'Contact'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="font-medium transition-colors"
                style={{ color: isDark ? '#F5F5F5' : '#1A1A1A' }}
                onMouseEnter={(e) => e.target.style.color = isDark ? '#D97C9E' : '#F4A6C1'}
                onMouseLeave={(e) => e.target.style.color = isDark ? '#F5F5F5' : '#1A1A1A'}
              >
                {item}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <button
              onClick={toggleTheme}
              className="p-3 rounded-full transition-all duration-300"
              style={{
                backgroundColor: isDark ? '#16161B' : '#FBE7EF',
              }}
              aria-label="Toggle theme"
            >
              <AnimatePresence mode="wait">
                {isDark ? (
                  <motion.svg
                    key="sun"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="w-5 h-5"
                    style={{ color: '#D97C9E' }}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                  </motion.svg>
                ) : (
                  <motion.svg
                    key="bulb"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="w-5 h-5"
                    style={{ color: '#F4A6C1' }}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </motion.svg>
                )}
              </AnimatePresence>
            </button>

            <a
              href="#booking"
              className="hidden sm:inline-flex btn-glow px-6 py-3 text-white font-semibold rounded-full transition-all duration-300 hover:-translate-y-0.5"
              style={{
                backgroundColor: isDark ? '#D97C9E' : '#F4A6C1',
                boxShadow: '0 4px 15px rgba(244, 166, 193, 0.3)'
              }}
            >
              Book Now
            </a>
          </div>
        </div>
      </div>
    </header>
  )
}

// Hero Section
function Hero() {
  const { isDark } = useTheme()

  return (
    <section
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden"
      style={{
        background: isDark
          ? 'linear-gradient(180deg, #0E0E11 0%, #0E0E11 50%, #16161B 100%)'
          : 'linear-gradient(180deg, #FBE7EF 0%, #FFFFFF 50%, #FFFFFF 100%)'
      }}
    >
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute top-1/4 -left-1/4 w-96 h-96 rounded-full blur-3xl"
          style={{ backgroundColor: isDark ? 'rgba(217, 124, 158, 0.05)' : 'rgba(244, 166, 193, 0.1)' }}
        />
        <div
          className="absolute bottom-1/4 -right-1/4 w-96 h-96 rounded-full blur-3xl"
          style={{ backgroundColor: isDark ? 'rgba(217, 124, 158, 0.05)' : 'rgba(244, 166, 193, 0.1)' }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-8"
        >
          <img
            src="/logo.png"
            alt="The Classiest Cleaners"
            className="mx-auto w-72 md:w-96 lg:w-[450px] h-auto"
            style={{ filter: 'drop-shadow(0 8px 30px rgba(244, 166, 193, 0.2))' }}
          />
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight"
          style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            color: isDark ? '#F5F5F5' : '#1A1A1A'
          }}
        >
          Premium Cleaning Services<br />
          <span style={{ color: isDark ? '#D97C9E' : '#F4A6C1' }}>You Can Trust</span>
        </motion.h1>

        {/* Subtext with bullets */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-wrap justify-center gap-4 md:gap-8 mb-10"
          style={{ color: isDark ? 'rgba(245, 245, 245, 0.7)' : 'rgba(26, 26, 26, 0.7)' }}
        >
          {['Professional & Reliable', 'Attention to Detail', 'Residential & Commercial'].map((text, i) => (
            <span key={i} className="flex items-center gap-2">
              <CheckIcon className="w-5 h-5" style={{ color: isDark ? '#D97C9E' : '#F4A6C1' }} />
              {text}
            </span>
          ))}
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href="#booking"
            className="btn-glow inline-flex items-center justify-center px-8 py-4 text-white font-semibold text-lg rounded-full transition-all duration-300 hover:-translate-y-1"
            style={{
              backgroundColor: isDark ? '#D97C9E' : '#F4A6C1',
              boxShadow: isDark ? '0 8px 30px rgba(217, 124, 158, 0.3)' : '0 8px 30px rgba(244, 166, 193, 0.3)'
            }}
          >
            Request a Booking
            <svg className="w-5 h-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
          <a
            href="#services"
            className="inline-flex items-center justify-center px-8 py-4 font-semibold text-lg rounded-full border-2 transition-all duration-300 hover:text-white"
            style={{
              borderColor: isDark ? '#F5F5F5' : '#1A1A1A',
              color: isDark ? '#F5F5F5' : '#1A1A1A'
            }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = isDark ? '#F5F5F5' : '#1A1A1A'
              e.target.style.color = isDark ? '#0E0E11' : '#FFFFFF'
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = 'transparent'
              e.target.style.color = isDark ? '#F5F5F5' : '#1A1A1A'
            }}
          >
            View Services
          </a>
        </motion.div>

        {/* Trust badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 flex flex-wrap justify-center gap-6 md:gap-12"
        >
          {['Fully Insured', 'Trusted Local Cleaners', 'Satisfaction Guaranteed'].map((badge, i) => (
            <div
              key={i}
              className="flex items-center gap-2 text-sm"
              style={{ color: isDark ? 'rgba(245, 245, 245, 0.6)' : 'rgba(26, 26, 26, 0.6)' }}
            >
              <ShieldIcon style={{ color: isDark ? '#D97C9E' : '#F4A6C1' }} />
              {badge}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

// Services Section
function Services() {
  const { isDark } = useTheme()

  const services = [
    {
      icon: (
        <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
      ),
      title: 'Residential Cleaning',
      points: ['Deep cleaning for every room', 'Weekly or fortnightly schedules', 'Move-in & move-out cleans']
    },
    {
      icon: (
        <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      ),
      title: 'Commercial Spaces',
      points: ['Office & retail cleaning', 'After-hours availability', 'Customized cleaning plans']
    },
    {
      icon: (
        <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
        </svg>
      ),
      title: 'Specialty Services',
      points: ['End of lease cleaning', 'Post-construction cleanup', 'One-time deep cleans']
    },
  ]

  return (
    <section
      id="services"
      className="py-24"
      style={{ backgroundColor: isDark ? '#0E0E11' : '#FFFFFF' }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <span
            className="inline-block px-4 py-1 text-sm font-semibold rounded-full mb-4"
            style={{
              backgroundColor: isDark ? '#16161B' : '#FBE7EF',
              color: isDark ? '#D97C9E' : '#F4A6C1'
            }}
          >
            Our Services
          </span>
          <h2
            className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4"
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              color: isDark ? '#F5F5F5' : '#1A1A1A'
            }}
          >
            Cleaning Solutions for Every Need
          </h2>
          <p
            className="max-w-2xl mx-auto text-lg"
            style={{ color: isDark ? 'rgba(245, 245, 245, 0.7)' : 'rgba(26, 26, 26, 0.7)' }}
          >
            From regular home maintenance to specialized commercial cleaning, we deliver exceptional results every time.
          </p>
        </AnimatedSection>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <AnimatedSection key={i} delay={i * 0.15}>
              <div
                className="group h-full p-8 rounded-2xl border transition-all duration-300 hover:-translate-y-2"
                style={{
                  backgroundColor: isDark ? 'rgba(22, 22, 27, 0.5)' : 'rgba(251, 231, 239, 0.5)',
                  borderColor: isDark ? '#2A2A2F' : '#EDEDED'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = isDark ? '#D97C9E' : '#F4A6C1'
                  e.currentTarget.style.boxShadow = isDark
                    ? '0 20px 40px rgba(217, 124, 158, 0.15)'
                    : '0 20px 40px rgba(244, 166, 193, 0.15)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = isDark ? '#2A2A2F' : '#EDEDED'
                  e.currentTarget.style.boxShadow = 'none'
                }}
              >
                <div
                  className="w-16 h-16 flex items-center justify-center rounded-xl mb-6 transition-transform duration-300 group-hover:scale-110"
                  style={{
                    backgroundColor: isDark ? '#0E0E11' : '#FFFFFF',
                    color: isDark ? '#D97C9E' : '#F4A6C1'
                  }}
                >
                  {service.icon}
                </div>
                <h3
                  className="text-xl font-bold mb-4"
                  style={{
                    fontFamily: "'Playfair Display', Georgia, serif",
                    color: isDark ? '#F5F5F5' : '#1A1A1A'
                  }}
                >
                  {service.title}
                </h3>
                <ul className="space-y-3">
                  {service.points.map((point, j) => (
                    <li
                      key={j}
                      className="flex items-start gap-3"
                      style={{ color: isDark ? 'rgba(245, 245, 245, 0.7)' : 'rgba(26, 26, 26, 0.7)' }}
                    >
                      <CheckIcon
                        className="w-5 h-5 flex-shrink-0 mt-0.5"
                        style={{ color: isDark ? '#D97C9E' : '#F4A6C1' }}
                      />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}

// Team/Trust Section
function TeamSection() {
  const { isDark } = useTheme()

  return (
    <section
      id="about"
      className="py-24"
      style={{ backgroundColor: isDark ? '#16161B' : 'rgba(251, 231, 239, 0.3)' }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <AnimatedSection>
            <div className="relative">
              <div
                className="absolute inset-0 rounded-2xl transform rotate-3"
                style={{ backgroundColor: isDark ? '#D97C9E' : '#F4A6C1' }}
              />
              <img
                src="/group photo.jpg"
                alt="The Classiest Cleaners Team"
                className="relative rounded-2xl shadow-2xl w-full h-[500px] object-cover"
                style={{ objectPosition: 'center 30%' }}
              />
              {/* Floating badge */}
              <div
                className="absolute -bottom-6 -right-6 md:right-8 px-6 py-4 rounded-xl shadow-lg"
                style={{ backgroundColor: isDark ? '#0E0E11' : '#FFFFFF' }}
              >
                <div
                  className="text-3xl font-bold"
                  style={{
                    fontFamily: "'Playfair Display', Georgia, serif",
                    color: isDark ? '#D97C9E' : '#F4A6C1'
                  }}
                >
                  7+
                </div>
                <div style={{ color: isDark ? 'rgba(245, 245, 245, 0.7)' : 'rgba(26, 26, 26, 0.7)' }} className="text-sm">
                  Team Members
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* Content */}
          <AnimatedSection delay={0.2}>
            <span
              className="inline-block px-4 py-1 text-sm font-semibold rounded-full mb-4"
              style={{
                backgroundColor: isDark ? 'rgba(217, 124, 158, 0.1)' : 'rgba(244, 166, 193, 0.1)',
                color: isDark ? '#D97C9E' : '#F4A6C1'
              }}
            >
              Meet Our Team
            </span>
            <h2
              className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6"
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                color: isDark ? '#F5F5F5' : '#1A1A1A'
              }}
            >
              A Team You Can<br />
              <span style={{ color: isDark ? '#D97C9E' : '#F4A6C1' }}>Rely On</span>
            </h2>
            <p
              className="text-lg mb-8 leading-relaxed"
              style={{ color: isDark ? 'rgba(245, 245, 245, 0.7)' : 'rgba(26, 26, 26, 0.7)' }}
            >
              Our professional cleaners are trained, vetted, and committed to delivering spotless results. We treat every space as if it were our own, bringing dedication and attention to detail to every job.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mb-8">
              {[
                { number: '500+', label: 'Happy Clients' },
                { number: '100%', label: 'Satisfaction' },
                { number: '5+', label: 'Years Experience' },
              ].map((stat, i) => (
                <div key={i} className="text-center">
                  <div
                    className="text-2xl md:text-3xl font-bold"
                    style={{
                      fontFamily: "'Playfair Display', Georgia, serif",
                      color: isDark ? '#D97C9E' : '#F4A6C1'
                    }}
                  >
                    {stat.number}
                  </div>
                  <div
                    className="text-sm"
                    style={{ color: isDark ? 'rgba(245, 245, 245, 0.6)' : 'rgba(26, 26, 26, 0.6)' }}
                  >
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            <a
              href="#booking"
              className="btn-glow inline-flex items-center px-8 py-4 text-white font-semibold rounded-full transition-all duration-300 hover:-translate-y-1"
              style={{
                backgroundColor: isDark ? '#D97C9E' : '#F4A6C1',
                boxShadow: isDark ? '0 8px 30px rgba(217, 124, 158, 0.3)' : '0 8px 30px rgba(244, 166, 193, 0.3)'
              }}
            >
              Get a Free Quote
              <svg className="w-5 h-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}

// Booking Section
function BookingSection() {
  const { isDark } = useTheme()
  const [formData, setFormData] = useState({
    name: '',
    contact: '',
    service: '',
    message: ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    alert('Thank you for your inquiry! We will get back to you shortly.')
  }

  return (
    <section
      id="booking"
      className="py-24"
      style={{ backgroundColor: isDark ? '#0E0E11' : '#FFFFFF' }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <AnimatedSection>
            <span
              className="inline-block px-4 py-1 text-sm font-semibold rounded-full mb-4"
              style={{
                backgroundColor: isDark ? '#16161B' : '#FBE7EF',
                color: isDark ? '#D97C9E' : '#F4A6C1'
              }}
            >
              Get Started
            </span>
            <h2
              className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6"
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                color: isDark ? '#F5F5F5' : '#1A1A1A'
              }}
            >
              Ready for a<br />
              <span style={{ color: isDark ? '#D97C9E' : '#F4A6C1' }}>Spotless Space?</span>
            </h2>
            <p
              className="text-lg mb-8 leading-relaxed"
              style={{ color: isDark ? 'rgba(245, 245, 245, 0.7)' : 'rgba(26, 26, 26, 0.7)' }}
            >
              Fill out the form and we'll get back to you within 24 hours with a personalized quote. No obligations, just exceptional service.
            </p>

            {/* Features */}
            <div className="space-y-4">
              {[
                'Free, no-obligation quotes',
                'Flexible scheduling options',
                'Eco-friendly cleaning products',
                'Satisfaction guaranteed'
              ].map((feature, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3"
                  style={{ color: isDark ? 'rgba(245, 245, 245, 0.8)' : 'rgba(26, 26, 26, 0.8)' }}
                >
                  <div
                    className="w-6 h-6 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: isDark ? 'rgba(217, 124, 158, 0.2)' : 'rgba(244, 166, 193, 0.2)' }}
                  >
                    <CheckIcon className="w-4 h-4" style={{ color: isDark ? '#D97C9E' : '#F4A6C1' }} />
                  </div>
                  {feature}
                </div>
              ))}
            </div>
          </AnimatedSection>

          {/* Form */}
          <AnimatedSection delay={0.2}>
            <form
              onSubmit={handleSubmit}
              className="p-8 rounded-2xl border"
              style={{
                backgroundColor: isDark ? 'rgba(22, 22, 27, 0.5)' : 'rgba(251, 231, 239, 0.5)',
                borderColor: isDark ? '#2A2A2F' : '#EDEDED'
              }}
            >
              <div className="space-y-6">
                <div>
                  <label
                    className="block text-sm font-medium mb-2"
                    style={{ color: isDark ? '#F5F5F5' : '#1A1A1A' }}
                  >
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="form-input w-full px-4 py-3 rounded-xl transition-all"
                    style={{
                      backgroundColor: isDark ? '#0E0E11' : '#FFFFFF',
                      borderColor: isDark ? '#2A2A2F' : '#EDEDED',
                      color: isDark ? '#F5F5F5' : '#1A1A1A',
                      border: '1px solid'
                    }}
                    placeholder="John Smith"
                  />
                </div>

                <div>
                  <label
                    className="block text-sm font-medium mb-2"
                    style={{ color: isDark ? '#F5F5F5' : '#1A1A1A' }}
                  >
                    Email or Phone
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.contact}
                    onChange={(e) => setFormData({...formData, contact: e.target.value})}
                    className="form-input w-full px-4 py-3 rounded-xl transition-all"
                    style={{
                      backgroundColor: isDark ? '#0E0E11' : '#FFFFFF',
                      borderColor: isDark ? '#2A2A2F' : '#EDEDED',
                      color: isDark ? '#F5F5F5' : '#1A1A1A',
                      border: '1px solid'
                    }}
                    placeholder="john@email.com or 0400 000 000"
                  />
                </div>

                <div>
                  <label
                    className="block text-sm font-medium mb-2"
                    style={{ color: isDark ? '#F5F5F5' : '#1A1A1A' }}
                  >
                    Service Type
                  </label>
                  <select
                    required
                    value={formData.service}
                    onChange={(e) => setFormData({...formData, service: e.target.value})}
                    className="form-input w-full px-4 py-3 rounded-xl transition-all"
                    style={{
                      backgroundColor: isDark ? '#0E0E11' : '#FFFFFF',
                      borderColor: isDark ? '#2A2A2F' : '#EDEDED',
                      color: isDark ? '#F5F5F5' : '#1A1A1A',
                      border: '1px solid'
                    }}
                  >
                    <option value="">Select a service...</option>
                    <option value="residential">Residential Cleaning</option>
                    <option value="commercial">Commercial Cleaning</option>
                    <option value="end-of-lease">End of Lease Clean</option>
                    <option value="deep-clean">Deep Clean</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label
                    className="block text-sm font-medium mb-2"
                    style={{ color: isDark ? '#F5F5F5' : '#1A1A1A' }}
                  >
                    Message
                  </label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    className="form-input w-full px-4 py-3 rounded-xl transition-all resize-none"
                    style={{
                      backgroundColor: isDark ? '#0E0E11' : '#FFFFFF',
                      borderColor: isDark ? '#2A2A2F' : '#EDEDED',
                      color: isDark ? '#F5F5F5' : '#1A1A1A',
                      border: '1px solid'
                    }}
                    placeholder="Tell us about your cleaning needs..."
                  />
                </div>

                <button
                  type="submit"
                  className="btn-glow w-full py-4 text-white font-semibold text-lg rounded-xl transition-all duration-300 hover:-translate-y-0.5"
                  style={{
                    backgroundColor: isDark ? '#D97C9E' : '#F4A6C1',
                    boxShadow: isDark ? '0 8px 30px rgba(217, 124, 158, 0.3)' : '0 8px 30px rgba(244, 166, 193, 0.3)'
                  }}
                >
                  Send Request
                </button>
              </div>
            </form>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}

// Footer
function Footer() {
  const { isDark } = useTheme()

  return (
    <footer
      className="py-16 border-t"
      style={{
        backgroundColor: isDark ? '#0E0E11' : '#1A1A1A',
        borderColor: isDark ? '#2A2A2F' : '#EDEDED'
      }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col items-center text-center">
          {/* Logo */}
          <img
            src="/logo.png"
            alt="The Classiest Cleaners"
            className="h-20 md:h-24 w-auto mb-8"
            style={{ filter: 'brightness(0) invert(1)', opacity: 0.9 }}
          />

          {/* Contact Info */}
          <div className="flex flex-wrap justify-center gap-6 md:gap-12 mb-8" style={{ color: 'rgba(245, 245, 245, 0.7)' }}>
            <a href="tel:+61400000000" className="hover:text-[#F4A6C1] transition-colors">
              0400 000 000
            </a>
            <a href="mailto:hello@classiestcleaners.com.au" className="hover:text-[#F4A6C1] transition-colors">
              hello@classiestcleaners.com.au
            </a>
            <span>Perth, Western Australia</span>
          </div>

          {/* Social Links */}
          <div className="flex gap-4 mb-8">
            {['facebook', 'instagram'].map((social) => (
              <a
                key={social}
                href="#"
                className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300"
                style={{
                  backgroundColor: 'rgba(245, 245, 245, 0.1)',
                  color: 'rgba(245, 245, 245, 0.7)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#F4A6C1'
                  e.currentTarget.style.color = '#FFFFFF'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'rgba(245, 245, 245, 0.1)'
                  e.currentTarget.style.color = 'rgba(245, 245, 245, 0.7)'
                }}
              >
                {social === 'facebook' ? (
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
                  </svg>
                ) : (
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                  </svg>
                )}
              </a>
            ))}
          </div>

          {/* Copyright */}
          <div style={{ color: 'rgba(245, 245, 245, 0.5)' }} className="text-sm">
            &copy; {new Date().getFullYear()} The Classiest Cleaners. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  )
}

// Main App
function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  )
}

function AppContent() {
  const { isDark } = useTheme()

  return (
    <div
      className="min-h-screen transition-colors duration-300"
      style={{ backgroundColor: isDark ? '#0E0E11' : '#FFFFFF' }}
    >
      <SparkleEffect />
      <Header />
      <main>
        <Hero />
        <Services />
        <TeamSection />
        <BookingSection />
      </main>
      <Footer />
    </div>
  )
}

export default App
