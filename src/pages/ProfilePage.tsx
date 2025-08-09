import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { useWallet } from '../contexts/WalletContext'
import { Trophy, Heart, MessageCircle, Sparkles } from 'lucide-react'
import VirtualPetRoom from '../components/VirtualPetRoom'
import NFTCollection from '../components/NFTCollection'
import PetProgress from '../components/PetProgress'

const ProfilePage: React.FC = () => {
  const { account } = useWallet()
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('room')

  useEffect(() => {
    if (!account) {
      navigate('/')
    }
  }, [account, navigate])

  if (!account) {
    return null
  }

  const badges = [
    { id: '1', name: 'Early Adopter', icon: '🌟', description: 'One of the first users' },
    { id: '2', name: 'Wildlife Protector', icon: '🦁', description: 'Adopted 3 wildlife animals' },
    { id: '3', name: 'Generous Heart', icon: '❤️', description: 'Donated over 0.5 ETH' },
  ]

  const tabs = [
    { id: 'room', label: 'Pet Room', icon: Heart },
    { id: 'nfts', label: 'NFT Collection', icon: Sparkles },
    { id: 'progress', label: 'Pet Progress', icon: Trophy },
  ]

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <div className="glass rounded-3xl p-8 mb-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-4xl font-bold text-white mb-2">My Profile</h1>
                <p className="text-white/70">Wallet: {account.slice(0, 6)}...{account.slice(-4)}</p>
              </div>
              <div className="text-right">
                <p className="text-white/70 mb-1">Total Donations</p>
                <p className="text-3xl font-bold text-white">0.245 ETH</p>
              </div>
            </div>

            {/* Badges */}
            <div className="flex space-x-4">
              {badges.map(badge => (
                <div key={badge.id} className="glass rounded-xl p-4 flex items-center space-x-3">
                  <span className="text-3xl">{badge.icon}</span>
                  <div>
                    <p className="text-white font-semibold">{badge.name}</p>
                    <p className="text-white/60 text-sm">{badge.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="flex justify-center mb-8">
            <div className="glass rounded-full p-2 flex space-x-2">
              {tabs.map(tab => {
                const Icon = tab.icon
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-6 py-3 rounded-full transition-all flex items-center space-x-2 ${
                      activeTab === tab.id
                        ? 'bg-white/30 text-white font-semibold'
                        : 'text-white/70 hover:text-white'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{tab.label}</span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Tab Content */}
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            {activeTab === 'room' && <VirtualPetRoom />}
            {activeTab === 'nfts' && <NFTCollection />}
            {activeTab === 'progress' && <PetProgress />}
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}

export default ProfilePage
