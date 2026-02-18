import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Box, Globe, Smartphone, Cloud, Palette, Cpu } from 'lucide-react'

const services = [
  {
    icon: Box,
    title: '3D Web Experiences',
    description: 'Immersive WebGL-powered websites with interactive 3D elements that captivate your audience.',
    color: '#00d4ff',
  },
  {
    icon: Globe,
    title: 'Web Development',
    description: 'Modern, responsive websites built with cutting-edge frameworks and best practices.',
    color: '#8b5cf6',
  },
  {
    icon: Smartphone,
    title: 'Mobile Apps',
    description: 'Native and cross-platform mobile applications that deliver exceptional user experiences.',
    color: '#ec4899',
  },
  {
    icon: Cloud,
    title: 'Cloud Solutions',
    description: 'Scalable cloud infrastructure and serverless architectures for enterprise applications.',
    color: '#00d4ff',
  },
  {
    icon: Palette,
    title: 'UI/UX Design',
    description: 'User-centered design solutions that combine aesthetics with functionality.',
    color: '#8b5cf6',
  },
  {
    icon: Cpu,
    title: 'AI Integration',
    description: 'Intelligent automation and machine learning solutions to power your business.',
    color: '#ec4899',
  },
]

function ServiceCard({ service, index }) {
  const cardRef = useRef(null)
  const [rotation, setRotation] = useState({ x: 0, y: 0 })

  const handleMouseMove = (e) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const centerX = rect.width / 2
    const centerY = rect.height / 2
    const rotateX = (y - centerY) / 20
    const rotateY = (centerX - x) / 20
    setRotation({ x: rotateX, y: rotateY })
  }

  const handleMouseLeave = () => {
    setRotation({ x: 0, y: 0 })
  }

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1000px) rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
      }}
      className="glass-card p-8 cursor-hover relative overflow-hidden group"
    >
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: `radial-gradient(circle at 50% 50%, ${service.color}20 0%, transparent 70%)`,
        }}
      />
      
      <div className="relative z-10">
        <div
          className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110"
          style={{
            background: `linear-gradient(135deg, ${service.color}40, ${service.color}10)`,
            border: `1px solid ${service.color}30`,
          }}
        >
          <service.icon className="w-8 h-8" style={{ color: service.color }} />
        </div>
        
        <h3 className="font-orbitron text-xl font-semibold mb-3">{service.title}</h3>
        <p className="font-exo text-gray-400 text-sm leading-relaxed">
          {service.description}
        </p>
      </div>

      <div
        className="absolute bottom-0 left-0 right-0 h-1 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"
        style={{ background: `linear-gradient(90deg, transparent, ${service.color}, transparent)` }}
      />
    </motion.div>
  )
}

export default function Services() {
  return (
    <section id="services" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-[#00d4ff] rounded-full blur-[150px] opacity-10" />
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-[#8b5cf6] rounded-full blur-[150px] opacity-10" />
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-[#00d4ff] font-exo text-sm uppercase tracking-wider">
            Our Services
          </span>
          <h2 className="font-orbitron text-4xl md:text-5xl font-bold mt-4 mb-6">
            Comprehensive <span className="gradient-text">Solutions</span>
          </h2>
          <p className="font-exo text-gray-400 max-w-2xl mx-auto">
            From concept to deployment, we offer end-to-end digital solutions tailored to your unique needs.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <ServiceCard key={service.title} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
