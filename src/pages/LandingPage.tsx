import React from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Heart, Shield, Globe, ArrowRight } from 'lucide-react'
import PetSprite from '../components/PetSprite'

const LandingPage: React.FC = () => {
  const navigate = useNavigate()

  const pets = [
    { type: 'cat', x: 10, y: 20 },
    { type: 'dog', x: 80, y: 30 },
    { type: 'rabbit', x: 20, y: 70 },
    { type: 'bird', x: 70, y: 60 },
    { type: 'sunbear', x: 40, y: 40 },
    { type: 'orangutan', x: 60, y: 80 },
    { type: 'turtle', x: 30, y: 50 },
    { type: 'monkey', x: 90, y: 50 }
  ]

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Animated pet sprites in background */}
      <div className="absolute inset-0 pointer-events-none">
        {pets.map((pet, index) => (
          <motion.div
            key={index}
            className="absolute"
            style={{ left: `${pet.x}%`, top: `${pet.y}%` }}
            animate={{
              x: [0, 20, -20, 0],
              y: [0, -10, 10, 0],
            }}
            transition={{
              duration: 10 + index * 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <PetSprite type={pet.type} size="small" />
          </motion.div>
        ))}
      </div>

      {/* Hero Section */}
      <section className="relative z-10 container mx-auto px-4 py-20">
        <motion.div 
          className="text-center max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-6xl md:text-7xl font-bold text-white mb-6">
            Adopt a Pet, Save a Life
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-12">
            Give stray pets and wildlife in care a virtual home through NFT-backed donations
          </p>
          
          <motion.button
            onClick={() => navigate('/adopt')}
            className="glass px-10 py-4 rounded-full text-white text-lg font-semibold hover:bg-white/20 transition-all flex items-center space-x-3 mx-auto"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Heart className="w-6 h-6" />
            <span>Start Adopting</span>
            <ArrowRight className="w-6 h-6" />
          </motion.button>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="relative z-10 container mx-auto px-4 py-20">
        <div className="grid md:grid-cols-3 gap-8">
          <motion.div 
            className="glass rounded-2xl p-8 text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Shield className="w-16 h-16 text-white mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-white mb-3">Blockchain Secured</h3>
            <p className="text-white/80">
              Every adoption is recorded on the Sepolia blockchain, ensuring transparency and permanence
            </p>
          </motion.div>

          <motion.div 
            className="glass rounded-2xl p-8 text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Heart className="w-16 h-16 text-white mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-white mb-3">Real Impact</h3>
            <p className="text-white/80">
              Your donations directly support local shelters and conservation efforts across Malaysia
            </p>
          </motion.div>

          <motion.div 
            className="glass rounded-2xl p-8 text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <Globe className="w-16 h-16 text-white mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-white mb-3">Community Driven</h3>
            <p className="text-white/80">
              Join Malaysia's first virtual pet care community and make a difference together
            </p>
          </motion.div>
        </div>
      </section>

      {/* Partners Section */}
      <section className="relative z-10 container mx-auto px-4 py-20">
        <motion.div 
          className="glass rounded-3xl p-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <h2 className="text-4xl font-bold text-white text-center mb-12">Our Partners</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="glass rounded-xl p-6 mb-4">
                <img 
                  src="https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=200&h=200&fit=crop" 
                  alt="Local Shelters"
                  className="w-32 h-32 rounded-full mx-auto object-cover"
                />
              </div>
              <h4 className="text-xl font-semibold text-white">Local Shelters</h4>
              <p className="text-white/70">Supporting nearby animal shelters</p>
            </div>
            
            <div className="text-center">
              <div className="glass rounded-xl p-6 mb-4">
                <img 
                  src="https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=200&h=200&fit=crop" 
                  alt="Sunbear Conservation"
                  className="w-32 h-32 rounded-full mx-auto object-cover"
                />
              </div>
              <h4 className="text-xl font-semibold text-white">Sunbear Conservation</h4>
              <p className="text-white/70">Protecting Malaysia's wildlife</p>
            </div>
            
            <div className="text-center">
              <div className="glass rounded-xl p-6 mb-4">
                <img 
                  src="https://images.unsplash.com/photo-1504208434309-cb69f4fe52b0?w=200&h=200&fit=crop" 
                  alt="Zoo Negara"
                  className="w-32 h-32 rounded-full mx-auto object-cover"
                />
              </div>
              <h4 className="text-xl font-semibold text-white">Zoo Negara</h4>
              <p className="text-white/70">National Zoo of Malaysia</p>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  )
}

export default LandingPage
