import React, { useState, useEffect } from 'react'
import { Instagram, Users, TrendingUp, Sparkles, Play, Pause, RotateCcw } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const FollowerGrowthSimulator = () => {
  const [profileUrl, setProfileUrl] = useState('')
  const [currentFollowers, setCurrentFollowers] = useState(0)
  const [targetFollowers] = useState(20000)
  const [isRunning, setIsRunning] = useState(false)
  const [isPaused, setIsPaused] = useState(false)
  const [progress, setProgress] = useState(0)
  const [speed, setSpeed] = useState(50)

  useEffect(() => {
    if (isRunning && !isPaused && currentFollowers < targetFollowers) {
      const increment = Math.ceil(targetFollowers / 200)
      const timeout = setTimeout(() => {
        setCurrentFollowers(prev => {
          const next = prev + increment
          if (next >= targetFollowers) {
            setIsRunning(false)
            setProgress(100)
            return targetFollowers
          }
          setProgress((next / targetFollowers) * 100)
          return next
        })
      }, 101 - speed)

      return () => clearTimeout(timeout)
    }
  }, [isRunning, isPaused, currentFollowers, targetFollowers, speed])

  const handleStart = () => {
    if (!profileUrl.trim()) {
      alert('Please enter an Instagram profile URL')
      return
    }
    setIsRunning(true)
    setIsPaused(false)
    if (currentFollowers >= targetFollowers) {
      setCurrentFollowers(0)
      setProgress(0)
    }
  }

  const handlePause = () => {
    setIsPaused(!isPaused)
  }

  const handleReset = () => {
    setIsRunning(false)
    setIsPaused(false)
    setCurrentFollowers(0)
    setProgress(0)
  }

  const formatNumber = (num) => {
    return num.toLocaleString('en-US')
  }

  return (
    <div className="max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl border border-white/20 overflow-hidden"
      >
        {/* Profile URL Input */}
        <div className="p-6 md:p-8 bg-gradient-to-r from-purple-500/20 to-pink-500/20">
          <label className="block text-white font-semibold mb-3 text-lg">
            Instagram Profile URL
          </label>
          <div className="flex gap-3">
            <div className="relative flex-1">
              <Instagram className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={profileUrl}
                onChange={(e) => setProfileUrl(e.target.value)}
                placeholder="https://instagram.com/your_profile"
                className="w-full pl-12 pr-4 py-4 bg-white/90 backdrop-blur-sm rounded-xl border-2 border-transparent focus:border-purple-400 focus:outline-none text-gray-800 placeholder-gray-500 font-medium transition-all"
                disabled={isRunning}
              />
            </div>
          </div>
        </div>

        {/* Statistics Display */}
        <div className="p-6 md:p-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            {/* Current Followers */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white shadow-lg"
            >
              <div className="flex items-center gap-2 mb-2">
                <Users className="w-5 h-5" />
                <span className="text-sm font-medium opacity-90">Current</span>
              </div>
              <div className="text-3xl font-bold">
                {formatNumber(currentFollowers)}
              </div>
            </motion.div>

            {/* Target Followers */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white shadow-lg"
            >
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="w-5 h-5" />
                <span className="text-sm font-medium opacity-90">Target</span>
              </div>
              <div className="text-3xl font-bold">
                {formatNumber(targetFollowers)}
              </div>
            </motion.div>

            {/* Remaining */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="bg-gradient-to-br from-pink-500 to-pink-600 rounded-xl p-6 text-white shadow-lg"
            >
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="w-5 h-5" />
                <span className="text-sm font-medium opacity-90">Remaining</span>
              </div>
              <div className="text-3xl font-bold">
                {formatNumber(Math.max(0, targetFollowers - currentFollowers))}
              </div>
            </motion.div>
          </div>

          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-2">
              <span className="text-white font-semibold">Progress</span>
              <span className="text-white font-bold">{progress.toFixed(1)}%</span>
            </div>
            <div className="w-full h-4 bg-white/20 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.3 }}
                className="h-full bg-gradient-to-r from-green-400 via-blue-500 to-purple-600 rounded-full relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-pulse"></div>
              </motion.div>
            </div>
          </div>

          {/* Speed Control */}
          <div className="mb-8">
            <label className="block text-white font-semibold mb-3">
              Animation Speed: {speed}%
            </label>
            <input
              type="range"
              min="10"
              max="100"
              value={speed}
              onChange={(e) => setSpeed(Number(e.target.value))}
              className="w-full h-2 bg-white/20 rounded-lg appearance-none cursor-pointer accent-purple-500"
              disabled={isRunning}
            />
          </div>

          {/* Control Buttons */}
          <div className="flex gap-4 justify-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleStart}
              disabled={isRunning && !isPaused}
              className={`flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-white shadow-lg transition-all ${
                isRunning && !isPaused
                  ? 'bg-gray-500 cursor-not-allowed opacity-50'
                  : 'bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700'
              }`}
            >
              <Play className="w-5 h-5" />
              Start Simulation
            </motion.button>

            {isRunning && (
              <motion.button
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handlePause}
                className="flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 rounded-xl font-bold text-white shadow-lg transition-all"
              >
                <Pause className="w-5 h-5" />
                {isPaused ? 'Resume' : 'Pause'}
              </motion.button>
            )}

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleReset}
              className="flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 rounded-xl font-bold text-white shadow-lg transition-all"
            >
              <RotateCcw className="w-5 h-5" />
              Reset
            </motion.button>
          </div>

          {/* Success Message */}
          <AnimatePresence>
            {currentFollowers >= targetFollowers && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                className="mt-6 p-4 bg-green-500/20 border-2 border-green-400 rounded-xl text-center"
              >
                <div className="flex items-center justify-center gap-2 text-green-300">
                  <Sparkles className="w-6 h-6" />
                  <span className="font-bold text-lg">Simulation Complete!</span>
                  <Sparkles className="w-6 h-6" />
                </div>
                <p className="text-green-200 mt-2">
                  Reached {formatNumber(targetFollowers)} followers
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* Info Cards */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8"
      >
        <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
          <h3 className="text-white font-bold text-lg mb-2 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-yellow-300" />
            What This Does
          </h3>
          <p className="text-white/80 text-sm">
            This application provides a visual demonstration of follower growth animation. 
            It's designed for UI/UX presentations, mockups, and educational purposes to show 
            how progress indicators and counters work.
          </p>
        </div>

        <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
          <h3 className="text-white font-bold text-lg mb-2 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-blue-300" />
            Important Note
          </h3>
          <p className="text-white/80 text-sm">
            This is a simulation only. Real follower growth comes from creating quality content, 
            engaging with your audience, and following Instagram's community guidelines. 
            Automated follower services violate platform policies.
          </p>
        </div>
      </motion.div>
    </div>
  )
}

export default FollowerGrowthSimulator
