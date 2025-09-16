import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Video, MousePointer, Gift, Users, Clock, Coins, ChevronRight } from 'lucide-react'

const Earn = () => {
  const earningMethods = [
    {
      id: 1,
      title: 'Watch Rewarded Videos',
      description: 'Watch short video ads and earn Baycoins',
      icon: Video,
      reward: '10-50',
      timeRequired: '30 seconds',
      available: 15,
      color: 'text-cyan-400',
      bgColor: 'bg-cyan-400/10',
      borderColor: 'border-cyan-400/30'
    },
    {
      id: 2,
      title: 'Complete PTC Tasks',
      description: 'Click on ads and visit websites',
      icon: MousePointer,
      reward: '5-25',
      timeRequired: '1-2 minutes',
      available: 8,
      color: 'text-green-400',
      bgColor: 'bg-green-400/10',
      borderColor: 'border-green-400/30'
    },
    {
      id: 3,
      title: 'Offerwalls & Surveys',
      description: 'Complete surveys and special offers',
      icon: Gift,
      reward: '100-500',
      timeRequired: '5-15 minutes',
      available: 12,
      color: 'text-purple-400',
      bgColor: 'bg-purple-400/10',
      borderColor: 'border-purple-400/30'
    },
    {
      id: 4,
      title: 'Refer Friends',
      description: 'Invite friends and earn from their activities',
      icon: Users,
      reward: '20% commission',
      timeRequired: 'Ongoing',
      available: '∞',
      color: 'text-pink-400',
      bgColor: 'bg-pink-400/10',
      borderColor: 'border-pink-400/30'
    }
  ]

  const recentTasks = [
    { title: 'Watch Gaming Ad', reward: 25, status: 'completed', time: '2 min ago' },
    { title: 'Visit Shopping Site', reward: 15, status: 'completed', time: '5 min ago' },
    { title: 'Complete Survey', reward: 200, status: 'pending', time: '10 min ago' },
    { title: 'App Download', reward: 150, status: 'completed', time: '1 hour ago' }
  ]

  const dailyBonus = {
    current: 3,
    total: 7,
    todayReward: 100,
    streakReward: 500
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
        <h1 className="text-2xl font-bold neon-text-purple mb-2">Earn Baycoins</h1>
        <p className="text-gray-400">Multiple ways to earn rewards!</p>
      </motion.div>

      {/* Daily Bonus */}
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <Card className="neon-glass border-yellow-400/30">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Gift className="text-yellow-400" size={24} />
              <span className="neon-text">Daily Bonus</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-white font-semibold">Day {dailyBonus.current} of {dailyBonus.total}</p>
                <p className="text-sm text-gray-400">Keep your streak alive!</p>
              </div>
              <div className="text-right">
                <p className="text-yellow-400 font-bold text-lg">+{dailyBonus.todayReward}</p>
                <p className="text-xs text-gray-400">Baycoins</p>
              </div>
            </div>
            
            {/* Progress Bar */}
            <div className="w-full bg-gray-700 rounded-full h-2 mb-4">
              <div 
                className="bg-gradient-to-r from-yellow-400 to-orange-400 h-2 rounded-full transition-all duration-500"
                style={{ width: `${(dailyBonus.current / dailyBonus.total) * 100}%` }}
              ></div>
            </div>
            
            <Button className="w-full neon-button">
              Claim Daily Bonus
            </Button>
          </CardContent>
        </Card>
      </motion.div>

      {/* Earning Methods */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="space-y-4"
      >
        <h2 className="text-lg font-semibold neon-text mb-4">Earning Methods</h2>
        
        {earningMethods.map((method, index) => {
          const Icon = method.icon
          return (
            <motion.div
              key={method.id}
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.3, delay: 0.3 + index * 0.1 }}
            >
              <Card className={`neon-glass ${method.borderColor} hover:scale-105 transition-transform cursor-pointer`}>
                <CardContent className="p-4">
                  <div className="flex items-center space-x-4">
                    <div className={`p-3 rounded-lg ${method.bgColor}`}>
                      <Icon className={method.color} size={24} />
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="font-semibold text-white">{method.title}</h3>
                          <p className="text-sm text-gray-400">{method.description}</p>
                        </div>
                        <Badge className="bg-green-400/20 text-green-400 border-green-400/30">
                          {method.available} available
                        </Badge>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4 text-sm text-gray-400">
                          <div className="flex items-center space-x-1">
                            <Coins className={method.color} size={14} />
                            <span className={`${method.color} font-semibold`}>{method.reward}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Clock size={14} />
                            <span>{method.timeRequired}</span>
                          </div>
                        </div>
                        <ChevronRight className="text-gray-400" size={16} />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )
        })}
      </motion.div>

      {/* Task Progress */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.5 }}
      >
        <Card className="neon-glass">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Clock className="text-cyan-400" size={20} />
              <span className="neon-text">Recent Activity</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentTasks.map((task, index) => (
                <motion.div
                  key={index}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.3, delay: 0.6 + index * 0.1 }}
                  className="flex items-center justify-between py-2 border-b border-gray-700 last:border-b-0"
                >
                  <div>
                    <p className="text-white font-medium">{task.title}</p>
                    <p className="text-xs text-gray-400">{task.time}</p>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center space-x-2">
                      <Badge 
                        className={`text-xs ${
                          task.status === 'completed' 
                            ? 'bg-green-400/20 text-green-400 border-green-400/30' 
                            : 'bg-yellow-400/20 text-yellow-400 border-yellow-400/30'
                        }`}
                      >
                        {task.status}
                      </Badge>
                      <p className="text-green-400 font-semibold">+{task.reward}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Earning Tips */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.7 }}
      >
        <Card className="neon-glass border-blue-400/30">
          <CardHeader>
            <CardTitle className="neon-text">💡 Earning Tips</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>• Complete daily bonuses to maximize your earnings</li>
              <li>• Refer friends to earn passive income from their activities</li>
              <li>• Check back regularly for new high-paying offers</li>
              <li>• Complete surveys during peak hours for bonus rewards</li>
            </ul>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}

export default Earn

