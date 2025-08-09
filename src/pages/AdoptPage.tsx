import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useWallet } from '../contexts/WalletContext'
import { Heart, MapPin, Info, Loader } from 'lucide-react'
import AdoptionCard from '../components/AdoptionCard'
import { adoptPet } from '../utils/contract'

interface Pet {
  id: string
  name: string
  type: string
  location: string
  organization: string
  description: string
  adoptionFee: string
  image: string
}

const AdoptPage: React.FC = () => {
  const { account, signer, connectWallet } = useWallet()
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [isAdopting, setIsAdopting] = useState<string | null>(null)

  const pets: Pet[] = [
    {
      id: '1',
      name: 'Mittens',
      type: 'cat',
      location: 'Petaling Jaya Shelter',
      organization: 'Local Shelter',
      description: 'A playful tabby cat looking for a loving home',
      adoptionFee: '0.01',
      image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400&h=400&fit=crop'
    },
    {
      id: '2',
      name: 'Bruno',
      type: 'dog',
      location: 'KL Animal Rescue',
      organization: 'Local Shelter',
      description: 'Friendly golden retriever mix, great with kids',
      adoptionFee: '0.015',
      image: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=400&h=400&fit=crop'
    },
    {
      id: '3',
      name: 'Sunny',
      type: 'sunbear',
      location: 'Sunbear Conservation Centre',
      organization: 'Conservation Foundation',
      description: 'Help support Sunny\'s rehabilitation and care',
      adoptionFee: '0.05',
      image: 'https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=400&h=400&fit=crop'
    },
    {
      id: '4',
      name: 'Coco',
      type: 'rabbit',
      location: 'Subang Animal Haven',
      organization: 'Local Shelter',
      description: 'Adorable dwarf rabbit needs a caring family',
      adoptionFee: '0.008',
      image: 'https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?w=400&h=400&fit=crop'
    },
    {
      id: '5',
      name: 'Kiki',
      type: 'capybara',
      location: 'Zoo Negara',
      organization: 'Zoo Negara',
      description: 'Support Kiki\'s care at the national zoo',
      adoptionFee: '0.03',
      image: 'https://images.unsplash.com/photo-1612892037765-91c3e7e3d3c7?w=400&h=400&fit=crop'
    },
    {
      id: '6',
      name: 'Raja',
      type: 'orangutan',
      location: 'Orangutan Sanctuary',
      organization: 'Conservation Foundation',
      description: 'Help protect Raja and his habitat',
      adoptionFee: '0.1',
      image: 'https://images.unsplash.com/photo-1514984879728-be0aff75a6e8?w=400&h=400&fit=crop'
    }
  ]

  const categories = [
    { id: 'all', label: 'All Pets' },
    { id: 'shelter', label: 'Shelter Animals' },
    { id: 'wildlife', label: 'Wildlife' },
    { id: 'zoo', label: 'Zoo Animals' }
  ]

  const filteredPets = selectedCategory === 'all' 
    ? pets 
    : pets.filter(pet => {
        if (selectedCategory === 'shelter') return ['cat', 'dog', 'rabbit'].includes(pet.type)
        if (selectedCategory === 'wildlife') return ['sunbear', 'orangutan'].includes(pet.type)
        if (selectedCategory === 'zoo') return pet.organization === 'Zoo Negara'
        return true
      })

  const handleAdopt = async (pet: Pet) => {
    if (!account) {
      await connectWallet()
      return
    }

    if (!signer) return

    setIsAdopting(pet.id)
    try {
      await adoptPet(signer, pet.id, pet.adoptionFee)
      // Handle successful adoption
      alert(`Successfully adopted ${pet.name}!`)
    } catch (error) {
      console.error('Adoption failed:', error)
      alert('Adoption failed. Please try again.')
    } finally {
      setIsAdopting(null)
    }
  }

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-bold text-white mb-4">Adopt a Virtual Pet</h1>
          <p className="text-xl text-white/80">Choose a pet to support and receive an NFT certificate</p>
        </motion.div>

        {/* Category Filter */}
        <div className="flex justify-center mb-12">
          <div className="glass rounded-full p-2 flex space-x-2">
            {categories.map(category => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-2 rounded-full transition-all ${
                  selectedCategory === category.id
                    ? 'bg-white/30 text-white font-semibold'
                    : 'text-white/70 hover:text-white'
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>

        {/* Info Banner */}
        {!account && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="glass rounded-xl p-6 mb-8 flex items-center space-x-4"
          >
            <Info className="w-6 h-6 text-white flex-shrink-0" />
            <p className="text-white">
              Connect your wallet to start adopting pets. All transactions are processed on the Sepolia testnet.
            </p>
          </motion.div>
        )}

        {/* Pet Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPets.map((pet, index) => (
            <motion.div
              key={pet.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <AdoptionCard
                pet={pet}
                onAdopt={() => handleAdopt(pet)}
                isAdopting={isAdopting === pet.id}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default AdoptPage
