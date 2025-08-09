import React from 'react'
import { MapPin, Heart, Loader } from 'lucide-react'

interface AdoptionCardProps {
  pet: {
    id: string
    name: string
    type: string
    location: string
    organization: string
    description: string
    adoptionFee: string
    image: string
  }
  onAdopt: () => void
  isAdopting: boolean
}

const AdoptionCard: React.FC<AdoptionCardProps> = ({ pet, onAdopt, isAdopting }) => {
  return (
    <div className="glass rounded-2xl overflow-hidden hover:transform hover:scale-105 transition-all duration-300">
      <div className="relative h-64">
        <img 
          src={pet.image} 
          alt={pet.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-4 right-4 glass rounded-full px-3 py-1">
          <span className="text-white font-semibold">{pet.adoptionFee} ETH</span>
        </div>
      </div>
      
      <div className="p-6">
        <h3 className="text-2xl font-bold text-white mb-2">{pet.name}</h3>
        <div className="flex items-center text-white/70 mb-3">
          <MapPin className="w-4 h-4 mr-1" />
          <span className="text-sm">{pet.location}</span>
        </div>
        <p className="text-white/80 mb-4">{pet.description}</p>
        <div className="mb-4">
          <span className="glass rounded-full px-3 py-1 text-sm text-white">
            {pet.organization}
          </span>
        </div>
        <button
          onClick={onAdopt}
          disabled={isAdopting}
          className="w-full glass rounded-lg py-3 text-white font-semibold hover:bg-white/20 transition-all flex items-center justify-center space-x-2"
        >
          {isAdopting ? (
            <>
              <Loader className="w-5 h-5 animate-spin" />
              <span>Processing...</span>
            </>
          ) : (
            <>
              <Heart className="w-5 h-5" />
              <span>Adopt Now</span>
            </>
          )}
        </button>
      </div>
    </div>
  )
}

export default AdoptionCard
