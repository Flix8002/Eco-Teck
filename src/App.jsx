import React from 'react'
import { Instagram, AlertCircle } from 'lucide-react'
import { motion } from 'framer-motion'
import FollowerGrowthSimulator from './components/FollowerGrowthSimulator'

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-pink-800 to-orange-600 animate-gradient">
      <div className="min-h-screen bg-black/20 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-8">
          {/* Header */}
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-8"
          >
            <div className="flex items-center justify-center gap-3 mb-4">
              <Instagram className="w-12 h-12 text-white" />
              <h1 className="text-4xl md:text-6xl font-bold text-white">
                Instagram Follower Simulator
              </h1>
            </div>
            <p className="text-white/90 text-lg md:text-xl max-w-3xl mx-auto">
              Visualize follower growth animation - For demonstration purposes only
            </p>
          </motion.div>

          {/* Disclaimer */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="max-w-4xl mx-auto mb-8 bg-yellow-500/20 border-2 border-yellow-400/50 rounded-xl p-4 backdrop-blur-md"
          >
            <div className="flex items-start gap-3">
              <AlertCircle className="w-6 h-6 text-yellow-300 flex-shrink-0 mt-0.5" />
              <div className="text-yellow-100">
                <p className="font-semibold mb-1">Educational Demonstration Only</p>
                <p className="text-sm text-yellow-200/90">
                  This is a simulation for visualization purposes. Adding real followers to Instagram accounts 
                  through automated means violates Instagram's Terms of Service. This tool demonstrates UI/UX 
                  concepts and follower growth visualization only.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Main Component */}
          <FollowerGrowthSimulator />

          {/* Footer */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="text-center mt-12 text-white/70 text-sm"
          >
            <p>Built for demonstration and educational purposes</p>
            <p className="mt-2">Always respect platform terms of service and community guidelines</p>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default App
