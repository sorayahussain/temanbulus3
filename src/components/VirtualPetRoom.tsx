import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Heart, MessageCircle, Sparkles } from 'lucide-react'
import PetSprite from './PetSprite'

interface VirtualPet {
  id: string
  name: string
  type: string
  status: string
  message: string
  happiness: number
  lastFed: Date
}

const VirtualPetRoom: React.FC = () => {
  const [selectedPet, setSelectedPet] = useState<string | null>(null)
  
  const pets: VirtualPet[] = [
    {
      id: '1',
      name: 'Mittens',
      type: 'cat',
      status: 'Happy',
      message: 'Thank you for the treats! Purr... 😸',
      happiness: 85,
      lastFed: new Date()
    },
    {
      id: '2',
      name: 'Bruno',
      type: 'dog',
      status: 'Playful',
      message: 'Woof! Can we play fetch? 🎾',
      happiness: 92,
      lastFed: new Date()
    },
    {
      id: '3',
      name: 'Sunny',
      type: 'sunbear',
      status: 'Content',
      message: 'The honey was delicious! 🍯',
      happiness: 78,
      lastFed: new Date()
    }
  ]

  const handleFeed = (petId: string) => {
    // Implement feeding logic
    console.log(`Feeding pet ${petId}`)
  }

  const handleChat = (petId: string) => {
    setSelectedPet(petId)
    // Implement chat with non-fungible agent
  }

  return (
    <div className="glass rounded-3xl p-8">
      <h2 className="text-3xl font-bold text-white mb-6">Virtual Pet Room</h2>
      
      {/* Pet Room Scene */}
      <div className="glass rounded-2xl p-8 mb-8 relative h-96 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-400/10 to-purple-400/10"></div>
        
        {/* Animated Pets */}
        {pets.map((pet, index) => (
          <motion.div
            key={pet.id}
            className="absolute cursor-pointer"
            style={{
              left: `${20 + index * 30}%`,
              bottom: '30%'
            }}
            animate={{
              y: [0, -10, 0],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              delay: index * 0.5
            }}
            onClick={() => handleChat(pet.id)}
          >
            <PetSprite type={pet.type} size="large" />
            
            {/* Speech Bubble */}
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              className="absolute -top-16 left-1/2 transform -translate-x-1/2 glass rounded-lg px-3 py-2 whitespace-nowrap"
            >
              <p className="text-white text-sm">{pet.message}</p>
              <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-white/20"></div>
            </motion.div>
            
            {/* Pet Name */}
            <p className="text-white text-center mt-2 font-semibold">{pet.name}</p>
          </motion.div>
        ))}
      </div>

      {/* Pet Status Cards */}
      <div className="grid md:grid-cols-3 gap-6">
        {pets.map(pet => (
          <div key={pet.id} className="glass rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-white">{pet.name}</h3>
              <span className="text-2xl">{pet.happiness}% 😊</span>
            </div>
            
            <div className="mb-4">
              <div className="flex justify-between text-white/70 text-sm mb-2">
                <span>Happiness</span>
                <span>{pet.happiness}%</span>
              </div>
              <div className="w-full bg-white/20 rounded-full h-2">
                <div 
                  className="bg-gradient-to-r from-green-400 to-blue-400 h-2 rounded-full"
                  style={{ width: `${pet.happiness}%` }}
                ></div>
              </div>
            </div>

            <div className="flex space-x-2">
              <button
                onClick={() => handleFeed(pet.id)}
                className="flex-1 glass rounded-lg py-2 text-white hover:bg-white/20 transition-all flex items-center justify-center space-x-1"
              >
                <Heart className="w-4 h-4" />
                <span>Feed</span>
              </button>
              <button
                onClick={() => handleChat(pet.id)}
                className="flex-1 glass rounded-lg py-2 text-white hover:bg-white/20 transition-all flex items-center justify-center space-x-1"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default VirtualPetRoom
