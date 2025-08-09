import React from 'react'
import { Cat, Dog, Bird, Heart } from 'lucide-react'

interface PetSpriteProps {
  type: string
  size?: 'small' | 'medium' | 'large'
  animated?: boolean
}

const PetSprite: React.FC<PetSpriteProps> = ({ type, size = 'medium', animated = false }) => {
  const sizeClasses = {
    small: 'w-8 h-8',
    medium: 'w-12 h-12',
    large: 'w-16 h-16'
  }

  const getSprite = () => {
    switch(type) {
      case 'cat':
        return <Cat className={`${sizeClasses[size]} text-white`} />
      case 'dog':
        return <Dog className={`${sizeClasses[size]} text-white`} />
      case 'bird':
        return <Bird className={`${sizeClasses[size]} text-white`} />
      case 'rabbit':
        return <div className={`${sizeClasses[size]} text-white text-center`}>🐰</div>
      case 'sunbear':
        return <div className={`${sizeClasses[size]} text-white text-center`}>🐻</div>
      case 'orangutan':
        return <div className={`${sizeClasses[size]} text-white text-center`}>🦧</div>
      case 'turtle':
        return <div className={`${sizeClasses[size]} text-white text-center`}>🐢</div>
      case 'monkey':
        return <div className={`${sizeClasses[size]} text-white text-center`}>🐵</div>
      case 'capybara':
        return <div className={`${sizeClasses[size]} text-white text-center`}>🦫</div>
      default:
        return <Heart className={`${sizeClasses[size]} text-white`} />
    }
  }

  return (
    <div className={animated ? 'animate-bounce' : ''}>
      {getSprite()}
    </div>
  )
}

export default PetSprite
