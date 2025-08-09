import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useWallet } from '../contexts/WalletContext'
import { Wallet, User, Home, Heart } from 'lucide-react'

const Navbar: React.FC = () => {
  const { account, connectWallet, disconnectWallet, isConnecting } = useWallet()
  const location = useLocation()

  const formatAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`
  }

  return (
    <nav className="glass sticky top-0 z-50 border-b border-white/20">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-2">
            <Heart className="w-8 h-8 text-white" fill="white" />
            <span className="text-2xl font-bold text-white">TemanBulus</span>
          </Link>

          <div className="flex items-center space-x-6">
            <Link 
              to="/" 
              className={`text-white hover:text-white/80 transition-colors ${location.pathname === '/' ? 'font-semibold' : ''}`}
            >
              <Home className="w-5 h-5 inline mr-2" />
              Home
            </Link>
            <Link 
              to="/adopt" 
              className={`text-white hover:text-white/80 transition-colors ${location.pathname === '/adopt' ? 'font-semibold' : ''}`}
            >
              <Heart className="w-5 h-5 inline mr-2" />
              Adopt
            </Link>
            {account && (
              <Link 
                to="/profile" 
                className={`text-white hover:text-white/80 transition-colors ${location.pathname === '/profile' ? 'font-semibold' : ''}`}
              >
                <User className="w-5 h-5 inline mr-2" />
                Profile
              </Link>
            )}
            
            {account ? (
              <div className="flex items-center space-x-3">
                <span className="text-white/80 text-sm">{formatAddress(account)}</span>
                <button
                  onClick={disconnectWallet}
                  className="glass px-4 py-2 rounded-lg text-white hover:bg-white/20 transition-all"
                >
                  Disconnect
                </button>
              </div>
            ) : (
              <button
                onClick={connectWallet}
                disabled={isConnecting}
                className="glass px-6 py-2 rounded-lg text-white hover:bg-white/20 transition-all flex items-center space-x-2"
              >
                <Wallet className="w-5 h-5" />
                <span>{isConnecting ? 'Connecting...' : 'Connect Wallet'}</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
