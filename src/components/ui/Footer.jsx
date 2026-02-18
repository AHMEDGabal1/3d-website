import { motion } from 'framer-motion'
import { Twitter, Linkedin, Github, MessageCircle } from 'lucide-react'

const footerLinks = {
  company: [
    { name: 'About', href: '#about' },
    { name: 'Careers', href: '#' },
    { name: 'Blog', href: '#' },
    { name: 'Press', href: '#' },
  ],
  services: [
    { name: '3D Development', href: '#services' },
    { name: 'AI Solutions', href: '#services' },
    { name: 'Web Apps', href: '#services' },
    { name: 'Mobile Apps', href: '#services' },
  ],
  legal: [
    { name: 'Privacy Policy', href: '#' },
    { name: 'Terms of Service', href: '#' },
    { name: 'Cookie Policy', href: '#' },
  ],
}

const socials = [
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Github, href: '#', label: 'GitHub' },
  { icon: MessageCircle, href: '#', label: 'Discord' },
]

export default function Footer() {
  return (
    <footer className="py-16 relative overflow-hidden">
      <div className="absolute inset-0 bg-[#0a0a0f]" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#00d4ff] to-transparent opacity-30" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
          <div className="lg:col-span-2">
            <a href="#" className="font-orbitron text-3xl font-bold gradient-text">
              NEXUS
            </a>
            <p className="font-exo text-gray-400 mt-4 mb-6 max-w-sm">
              Crafting immersive digital experiences and AI-powered solutions that push the boundaries of what's possible.
            </p>
            <div className="flex gap-4">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-white/20 transition-colors cursor-hover"
                  aria-label={social.label}
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-orbitron text-sm font-semibold mb-4 text-white">
              Company
            </h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="font-exo text-gray-400 hover:text-[#00d4ff] transition-colors text-sm cursor-hover"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-orbitron text-sm font-semibold mb-4 text-white">
              Services
            </h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="font-exo text-gray-400 hover:text-[#00d4ff] transition-colors text-sm cursor-hover"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-orbitron text-sm font-semibold mb-4 text-white">
              Legal
            </h4>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="font-exo text-gray-400 hover:text-[#00d4ff] transition-colors text-sm cursor-hover"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-exo text-gray-500 text-sm">
            © {new Date().getFullYear()} Nexus AI. All rights reserved.
          </p>
          <p className="font-exo text-gray-500 text-sm">
            Designed with passion for the future.
          </p>
        </div>
      </div>
    </footer>
  )
}
