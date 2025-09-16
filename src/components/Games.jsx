import { useState } from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Play, Trophy, Star, Clock, Coins } from 'lucide-react'

const Games = () => {
  const games = [
    {
      id: 1,
      title: 'Neon Runner',
      description: 'Fast-paced endless runner with neon aesthetics',
      reward: 50,
      difficulty: 'Easy',
      category: 'Arcade',
      rating: 4.8,
      playTime: '2-5 min',
      image: '🏃‍♂️'
    },
    {
      id: 2,
      title: 'Crypto Puzzle',
      description: 'Match crypto symbols to earn rewards',
      reward: 75,
      difficulty: 'Medium',
      category: 'Puzzle',
      rating: 4.6,
      playTime: '5-10 min',
      image: '🧩'
    },
    {
      id: 3,
      title: 'Space Defender',
      description: 'Defend your base from alien invaders',
      reward: 100,
      difficulty: 'Hard',
      category: 'Strategy',
      rating: 4.9,
      playTime: '10-15 min',
      image: '🚀'
    },
    {
      id: 4,
      title: 'Memory Matrix',
      description: 'Test your memory with glowing patterns',
      reward: 60,
      difficulty: 'Medium',
      category: 'Puzzle',
      rating: 4.5,
      playTime: '3-7 min',
      image: '🧠'
    },
    {
      id: 5,
      title: 'Coin Collector',
      description: 'Collect as many coins as possible',
      reward: 40,
      difficulty: 'Easy',
      category: 'Arcade',
      rating: 4.3,
      playTime: '2-4 min',
      image: '💰'
    }
  ]

  const categories = ['All', 'Arcade', 'Puzzle', 'Strategy']
  const [selectedCategory, setSelectedCategory] = useState('All')

  const filteredGames = selectedCategory === 'All' 
    ? games 
    : games.filter(game => game.category === selectedCategory)

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Easy': return 'text-green-400 bg-green-400/10 border-green-400/30'
      case 'Medium': return 'text-yellow-400 bg-yellow-400/10 border-yellow-400/30'
      case 'Hard': return 'text-red-400 bg-red-400/10 border-red-400/30'
      default: return 'text-gray-400 bg-gray-400/10 border-gray-400/30'
    }
  }

  return (
    <div className="p-4 space-y-6">
      {/* Header */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="text-center pt-4"
      >
        <h1 className="text-2xl font-bold neon-text-green mb-2">Games</h1>
        <p className="text-gray-400">Play fun games and earn Baycoins!</p>
      </motion.div>

      {/* Categories */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <div className="flex space-x-2 overflow-x-auto pb-2">
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(category)}
              className={`whitespace-nowrap ${
                selectedCategory === category 
                  ? 'neon-button' 
                  : 'border-gray-600 text-gray-400 hover:text-white hover:border-gray-400'
              }`}
            >
              {category}
            </Button>
          ))}
        </div>
      </motion.div>

      {/* Daily Challenge */}
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <Card className="neon-glass border-yellow-400/30">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Trophy className="text-yellow-400" size={24} />
              <span className="neon-text">Daily Challenge</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-white">Score 1000+ in any game</h3>
                <p className="text-sm text-gray-400">Bonus reward: +200 Baycoins</p>
              </div>
              <Badge className="bg-yellow-400/20 text-yellow-400 border-yellow-400/30">
                24h left
              </Badge>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Games Grid */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="space-y-4"
      >
        {filteredGames.map((game, index) => (
          <motion.div
            key={game.id}
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.3, delay: 0.4 + index * 0.1 }}
          >
            <Card className="neon-glass hover:scale-105 transition-transform cursor-pointer">
              <CardContent className="p-4">
                <div className="flex items-start space-x-4">
                  {/* Game Icon */}
                  <div className="text-4xl">{game.image}</div>
                  
                  {/* Game Info */}
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="font-semibold text-white text-lg">{game.title}</h3>
                        <p className="text-sm text-gray-400">{game.description}</p>
                      </div>
                      <Badge className={getDifficultyColor(game.difficulty)}>
                        {game.difficulty}
                      </Badge>
                    </div>
                    
                    {/* Game Stats */}
                    <div className="flex items-center space-x-4 mb-3 text-sm text-gray-400">
                      <div className="flex items-center space-x-1">
                        <Star className="text-yellow-400" size={14} />
                        <span>{game.rating}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock size={14} />
                        <span>{game.playTime}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Coins className="text-purple-400" size={14} />
                        <span className="text-purple-400 font-semibold">+{game.reward}</span>
                      </div>
                    </div>
                    
                    {/* Play Button */}
                    <Button className="neon-button w-full">
                      <Play size={16} className="mr-2" />
                      Play Now
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      {/* Leaderboard Preview */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.6 }}
      >
        <Card className="neon-glass">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Trophy className="text-cyan-400" size={20} />
              <span className="neon-text">Top Players Today</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {[
                { rank: 1, name: 'CyberGamer', score: 15420 },
                { rank: 2, name: 'NeonMaster', score: 12890 },
                { rank: 3, name: 'PixelHunter', score: 11750 }
              ].map((player) => (
                <div key={player.rank} className="flex items-center justify-between py-2">
                  <div className="flex items-center space-x-3">
                    <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                      player.rank === 1 ? 'bg-yellow-400/20 text-yellow-400' :
                      player.rank === 2 ? 'bg-gray-400/20 text-gray-400' :
                      'bg-orange-400/20 text-orange-400'
                    }`}>
                      {player.rank}
                    </span>
                    <span className="text-white">{player.name}</span>
                  </div>
                  <span className="text-cyan-400 font-semibold">{player.score.toLocaleString()}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}

export default Games

