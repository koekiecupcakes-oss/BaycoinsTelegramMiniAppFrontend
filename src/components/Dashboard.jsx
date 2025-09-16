import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Coins, Play, Video, Users, TrendingUp } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const Dashboard = () => {
  const navigate = useNavigate()
  
  const userBalance = 12345
  const todayEarnings = 250
  const weeklyEarnings = 1750
  const monthlyEarnings = 7500

  const quickActions = [
    { 
      title: 'Watch Videos', 
      icon: Video, 
      color: 'text-cyan-400', 
      bgColor: 'bg-cyan-400/10',
      borderColor: 'border-cyan-400/30',
      action: () => navigate('/earn')
    },
    { 
      title: 'Play Games', 
      icon: Play, 
      color: 'text-green-400', 
      bgColor: 'bg-green-400/10',
      borderColor: 'border-green-400/30',
      action: () => navigate('/games')
    },
    { 
      title: 'Refer Friends', 
      icon: Users, 
      color: 'text-purple-400', 
      bgColor: 'bg-purple-400/10',
      borderColor: 'border-purple-400/30',
      action: () => navigate('/profile')
    }
  ]

  const recentActivities = [
    { type: 'Video', amount: 50, time: '2 minutes ago' },
    { type: 'Game', amount: 100, time: '15 minutes ago' },
    { type: 'Survey', amount: 200, time: '1 hour ago' },
    { type: 'Referral', amount: 500, time: '3 hours ago' }
  ]

  return (
    <div className="p-4 space-y-6">
      {/* Header */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="text-center pt-4"
      >
        <h1 className="text-2xl font-bold neon-text mb-2">Dashboard</h1>
        <p className="text-gray-400">Welcome back, Earner!</p>
      </motion.div>

      {/* Balance Card */}
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <Card className="balance-card">
          <CardContent className="p-6 text-center">
            <div className="flex items-center justify-center mb-4">
              <Coins className="text-purple-400 mr-2" size={32} />
              <span className="text-3xl font-bold neon-text-purple">
                {userBalance.toLocaleString()}
              </span>
            </div>
            <p className="text-gray-400 mb-4">Total Baycoins</p>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <p className="text-lg font-semibold neon-text-green">+{todayEarnings}</p>
                <p className="text-xs text-gray-400">Today</p>
              </div>
              <div>
                <p className="text-lg font-semibold neon-text">+{weeklyEarnings}</p>
                <p className="text-xs text-gray-400">This Week</p>
              </div>
              <div>
                <p className="text-lg font-semibold neon-text-pink">+{monthlyEarnings}</p>
                <p className="text-xs text-gray-400">This Month</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Quick Actions */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <h2 className="text-lg font-semibold neon-text mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 gap-3">
          {quickActions.map((action, index) => {
            const Icon = action.icon
            return (
              <motion.div
                key={action.title}
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.3, delay: 0.3 + index * 0.1 }}
              >
                <Card 
                  className={`neon-glass ${action.borderColor} cursor-pointer hover:scale-105 transition-transform`}
                  onClick={action.action}
                >
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-3">
                      <div className={`p-3 rounded-lg ${action.bgColor}`}>
                        <Icon className={action.color} size={24} />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-white">{action.title}</h3>
                        <p className="text-sm text-gray-400">Tap to start earning</p>
                      </div>
                      <TrendingUp className="text-gray-400" size={16} />
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </motion.div>

      {/* Recent Activities */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <h2 className="text-lg font-semibold neon-text mb-4">Recent Activities</h2>
        <Card className="neon-glass">
          <CardContent className="p-4">
            <div className="space-y-3">
              {recentActivities.map((activity, index) => (
                <motion.div
                  key={index}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.3, delay: 0.5 + index * 0.1 }}
                  className="flex items-center justify-between py-2 border-b border-gray-700 last:border-b-0"
                >
                  <div>
                    <p className="text-white font-medium">{activity.type}</p>
                    <p className="text-xs text-gray-400">{activity.time}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-green-400 font-semibold">+{activity.amount}</p>
                    <p className="text-xs text-gray-400">Baycoins</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}

export default Dashboard

