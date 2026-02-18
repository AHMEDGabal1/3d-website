import { motion } from 'framer-motion'
import { Brain, Rocket, Shield, Zap } from 'lucide-react'

const features = [
  {
    icon: Brain,
    title: 'AI Innovation',
    description: 'Leveraging cutting-edge artificial intelligence to solve complex problems and create intelligent experiences.',
  },
  {
    icon: Rocket,
    title: 'Rapid Delivery',
    description: 'Agile development methodology ensuring fast turnaround without compromising on quality.',
  },
  {
    icon: Shield,
    title: 'Secure Solutions',
    description: 'Enterprise-grade security protocols protecting your data and ensuring compliance.',
  },
  {
    icon: Zap,
    title: 'High Performance',
    description: 'Optimized code and architectures that deliver blazing-fast user experiences.',
  },
]

const stats = [
  { value: '150+', label: 'Projects Delivered' },
  { value: '50+', label: 'Happy Clients' },
  { value: '99%', label: 'Success Rate' },
  { value: '24/7', label: 'Support' },
]

export default function About() {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 animated-bg opacity-50" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-[#00d4ff] font-exo text-sm uppercase tracking-wider">
            About Us
          </span>
          <h2 className="font-orbitron text-4xl md:text-5xl font-bold mt-4 mb-6">
            Pioneering <span className="gradient-text">Digital Excellence</span>
          </h2>
          <p className="font-exo text-gray-400 max-w-2xl mx-auto">
            We are a team of visionaries, engineers, and creatives dedicated to transforming 
            ideas into immersive digital realities that captivate and inspire.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10, transition: { duration: 0.3 } }}
              className="glass-card p-8 cursor-hover"
            >
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#00d4ff] to-[#8b5cf6] flex items-center justify-center mb-6">
                <feature.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="font-orbitron text-xl font-semibold mb-3">{feature.title}</h3>
              <p className="font-exo text-gray-400 text-sm leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-card p-10"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="font-orbitron text-4xl md:text-5xl font-bold gradient-text mb-2">
                  {stat.value}
                </div>
                <div className="font-exo text-gray-400 text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
