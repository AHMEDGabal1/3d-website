import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ExternalLink, Github, ArrowRight } from 'lucide-react'

const projects = [
  {
    id: 1,
    title: 'Neural Interface',
    category: 'AI Dashboard',
    description: 'Real-time neural network visualization platform with interactive 3D graphs.',
    image: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800&q=80',
    tech: ['React', 'Three.js', 'TensorFlow'],
  },
  {
    id: 2,
    title: 'Quantum Finance',
    category: 'FinTech App',
    description: 'Next-generation trading platform with quantum-inspired algorithms.',
    image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800&q=80',
    tech: ['Next.js', 'WebGL', 'Python'],
  },
  {
    id: 3,
    title: 'MetaVerse Mall',
    category: 'E-Commerce',
    description: 'Immersive virtual shopping experience in the metaverse.',
    image: 'https://images.unsplash.com/photo-1614728263952-84ea256f9679?w=800&q=80',
    tech: ['Unity', 'WebXR', 'Node.js'],
  },
  {
    id: 4,
    title: 'Smart City',
    category: 'IoT Platform',
    description: 'AI-powered city management system with real-time data visualization.',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80',
    tech: ['Vue', 'D3.js', 'AWS'],
  },
  {
    id: 5,
    title: 'BioSynth',
    category: 'Healthcare AI',
    description: 'AI-driven molecular simulation for drug discovery.',
    image: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=800&q=80',
    tech: ['React', 'Python', 'WebGL'],
  },
  {
    id: 6,
    title: 'Cyber Arena',
    category: 'Gaming',
    description: 'Multiplayer cyberpunk gaming platform with real-time 3D graphics.',
    image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&q=80',
    tech: ['Three.js', 'Socket.io', 'Redis'],
  },
]

const categories = ['All', 'AI', 'FinTech', 'E-Commerce', 'IoT', 'Healthcare', 'Gaming']

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All')

  const filteredProjects = activeCategory === 'All' 
    ? projects 
    : projects.filter(p => 
        p.category.toLowerCase().includes(activeCategory.toLowerCase()) ||
        p.tech.some(t => t.toLowerCase().includes(activeCategory.toLowerCase()))
      )

  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#8b5cf6] rounded-full blur-[200px] opacity-5" />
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
            Our Work
          </span>
          <h2 className="font-orbitron text-4xl md:text-5xl font-bold mt-4 mb-6">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="font-exo text-gray-400 max-w-2xl mx-auto">
            Explore our portfolio of innovative solutions that push the boundaries of technology.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2 rounded-full font-exo text-sm transition-all duration-300 cursor-hover ${
                activeCategory === category
                  ? 'bg-gradient-to-r from-[#00d4ff] to-[#8b5cf6] text-white'
                  : 'glass text-gray-400 hover:text-white hover:bg-white/10'
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="glass-card overflow-hidden group cursor-hover"
              >
                <div className="relative h-48 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] to-transparent z-10" />
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute top-4 right-4 z-20 flex gap-2">
                    <button className="w-8 h-8 rounded-full glass flex items-center justify-center hover:bg-white/20 transition-colors">
                      <Github className="w-4 h-4" />
                    </button>
                    <button className="w-8 h-8 rounded-full glass flex items-center justify-center hover:bg-white/20 transition-colors">
                      <ExternalLink className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                
                <div className="p-6">
                  <span className="text-[#00d4ff] text-xs font-exo uppercase tracking-wider">
                    {project.category}
                  </span>
                  <h3 className="font-orbitron text-xl font-semibold mt-2 mb-2">
                    {project.title}
                  </h3>
                  <p className="font-exo text-gray-400 text-sm mb-4">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-full glass text-xs text-gray-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mt-12"
        >
          <button className="btn-gradient inline-flex items-center gap-2 cursor-hover">
            View All Projects
            <ArrowRight className="w-4 h-4" />
          </button>
        </motion.div>
      </div>
    </section>
  )
}
