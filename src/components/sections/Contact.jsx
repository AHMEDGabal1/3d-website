import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react'

const contactInfo = [
  { icon: Mail, label: 'Email', value: 'hello@nexusai.tech' },
  { icon: Phone, label: 'Phone', value: '+1 (555) 123-4567' },
  { icon: MapPin, label: 'Location', value: 'San Francisco, CA' },
]

export default function Contact() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    company: '',
    message: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setIsSubmitting(false)
    setIsSubmitted(true)
    setFormState({ name: '', email: '', company: '', message: '' })
  }

  const handleChange = (e) => {
    setFormState((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[#ec4899] rounded-full blur-[200px] opacity-10" />
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#00d4ff] rounded-full blur-[200px] opacity-10" />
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
            Contact Us
          </span>
          <h2 className="font-orbitron text-4xl md:text-5xl font-bold mt-4 mb-6">
            Let's Build <span className="gradient-text">Together</span>
          </h2>
          <p className="font-exo text-gray-400 max-w-2xl mx-auto">
            Ready to transform your digital presence? Get in touch and let's discuss your project.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="glass-card p-8 h-full">
              <h3 className="font-orbitron text-2xl font-semibold mb-8">
                Get in Touch
              </h3>
              
              <div className="space-y-6 mb-8">
                {contactInfo.map((info, index) => (
                  <motion.div
                    key={info.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="flex items-center gap-4"
                  >
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#00d4ff] to-[#8b5cf6] flex items-center justify-center">
                      <info.icon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <div className="text-gray-400 text-sm">{info.label}</div>
                      <div className="font-exo text-white">{info.value}</div>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="pt-8 border-t border-white/10">
                <p className="font-exo text-gray-400 text-sm mb-4">
                  Follow us on social media
                </p>
                <div className="flex gap-4">
                  {['Twitter', 'LinkedIn', 'GitHub', 'Discord'].map((social) => (
                    <a
                      key={social}
                      href="#"
                      className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-white/20 transition-colors cursor-hover"
                    >
                      <span className="text-xs font-exo">{social[0]}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="glass-card p-8">
              {isSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#00d4ff] to-[#8b5cf6] flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="font-orbitron text-2xl font-semibold mb-2">
                    Message Sent!
                  </h3>
                  <p className="font-exo text-gray-400">
                    We'll get back to you within 24 hours.
                  </p>
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="mt-6 text-[#00d4ff] hover:underline cursor-hover"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="relative">
                      <input
                        type="text"
                        name="name"
                        value={formState.name}
                        onChange={handleChange}
                        required
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white font-exo focus:border-[#00d4ff] focus:border-opacity-50 transition-colors peer"
                        placeholder=" "
                      />
                      <label className="absolute left-5 top-4 text-gray-400 text-sm font-exo transition-all peer-focus:-top-2 peer-focus:text-xs peer-focus:text-[#00d4ff] peer-[:not(:placeholder-shown)]:-top-2 peer-[:not(:placeholder-shown)]:text-xs bg-[#12121a] px-2 cursor-hover">
                        Your Name
                      </label>
                    </div>
                    
                    <div className="relative">
                      <input
                        type="email"
                        name="email"
                        value={formState.email}
                        onChange={handleChange}
                        required
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white font-exo focus:border-[#8b5cf6] focus:border-opacity-50 transition-colors peer"
                        placeholder=" "
                      />
                      <label className="absolute left-5 top-4 text-gray-400 text-sm font-exo transition-all peer-focus:-top-2 peer-focus:text-xs peer-focus:text-[#8b5cf6] peer-[:not(:placeholder-shown)]:-top-2 peer-[:not(:placeholder-shown)]:text-xs bg-[#12121a] px-2 cursor-hover">
                        Email Address
                      </label>
                    </div>
                  </div>

                  <div className="relative">
                    <input
                      type="text"
                      name="company"
                      value={formState.company}
                      onChange={handleChange}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white font-exo focus:border-[#ec4899] focus:border-opacity-50 transition-colors peer"
                      placeholder=" "
                    />
                    <label className="absolute left-5 top-4 text-gray-400 text-sm font-exo transition-all peer-focus:-top-2 peer-focus:text-xs peer-focus:text-[#ec4899] peer-[:not(:placeholder-shown)]:-top-2 peer-[:not(:placeholder-shown)]:text-xs bg-[#12121a] px-2 cursor-hover">
                      Company (Optional)
                    </label>
                  </div>

                  <div className="relative">
                    <textarea
                      name="message"
                      value={formState.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white font-exo focus:border-[#00d4ff] focus:border-opacity-50 transition-colors peer resize-none"
                      placeholder=" "
                    />
                    <label className="absolute left-5 top-4 text-gray-400 text-sm font-exo transition-all peer-focus:-top-2 peer-focus:text-xs peer-focus:text-[#00d4ff] peer-[:not(:placeholder-shown)]:-top-2 peer-[:not(:placeholder-shown)]:text-xs bg-[#12121a] px-2 cursor-hover">
                      Your Message
                    </label>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full btn-gradient py-4 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed cursor-hover"
                  >
                    {isSubmitting ? (
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <>
                        Send Message
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
