import { useState } from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { 
  User, 
  Wallet, 
  Users, 
  Settings, 
  Copy, 
  ExternalLink, 
  History,
  Bitcoin,
  CreditCard,
  Banknote,
  Bell,
  Shield,
  Globe,
  HelpCircle,
  LogOut
} from 'lucide-react'

const Profile = () => {
  const [activeTab, setActiveTab] = useState('profile')
  
  const userStats = {
    username: 'CyberEarner',
    email: 'user@example.com',
    totalEarned: 25750,
    currentBalance: 12345,
    referrals: 8,
    level: 'Gold',
    joinDate: 'March 2024'
  }

  const referralCode = 'BCE123XYZ'
  const referralLink = `https://baycoins.app/ref/${referralCode}`

  const transactions = [
    { id: 1, type: 'Video Reward', amount: 50, date: '2024-03-15', status: 'Completed' },
    { id: 2, type: 'Game Bonus', amount: 100, date: '2024-03-15', status: 'Completed' },
    { id: 3, type: 'PayPal Redemption', amount: -1000, date: '2024-03-14', status: 'Processing' },
    { id: 4, type: 'Referral Bonus', amount: 200, date: '2024-03-14', status: 'Completed' },
    { id: 5, type: 'Survey Reward', amount: 300, date: '2024-03-13', status: 'Completed' }
  ]

  const referredUsers = [
    { username: 'Friend1', earnings: 1250, joined: '2024-03-10' },
    { username: 'Friend2', earnings: 890, joined: '2024-03-08' },
    { username: 'Friend3', earnings: 2100, joined: '2024-03-05' }
  ]

  const tabs = [
    { id: 'profile', icon: User, label: 'Profile', color: 'text-pink-400' },
    { id: 'wallet', icon: Wallet, label: 'Wallet', color: 'text-cyan-400' },
    { id: 'referrals', icon: Users, label: 'Referrals', color: 'text-green-400' },
    { id: 'settings', icon: Settings, label: 'Settings', color: 'text-purple-400' }
  ]

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text)
    // You could add a toast notification here
  }

  const renderProfileContent = () => {
    switch (activeTab) {
      case 'profile':
        return (
          <div className="space-y-6">
            {/* User Info Card */}
            <Card className="neon-glass">
              <CardContent className="p-6 text-center">
                <div className="w-20 h-20 bg-gradient-to-r from-pink-400 to-purple-400 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <User className="text-white" size={32} />
                </div>
                <h2 className="text-xl font-bold neon-text-pink mb-2">{userStats.username}</h2>
                <p className="text-gray-400 mb-4">{userStats.email}</p>
                <Badge className="bg-yellow-400/20 text-yellow-400 border-yellow-400/30">
                  {userStats.level} Member
                </Badge>
              </CardContent>
            </Card>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
              <Card className="neon-glass">
                <CardContent className="p-4 text-center">
                  <p className="text-2xl font-bold neon-text-green">{userStats.totalEarned.toLocaleString()}</p>
                  <p className="text-sm text-gray-400">Total Earned</p>
                </CardContent>
              </Card>
              <Card className="neon-glass">
                <CardContent className="p-4 text-center">
                  <p className="text-2xl font-bold neon-text-purple">{userStats.referrals}</p>
                  <p className="text-sm text-gray-400">Referrals</p>
                </CardContent>
              </Card>
            </div>

            {/* Edit Profile */}
            <Card className="neon-glass">
              <CardHeader>
                <CardTitle className="neon-text">Edit Profile</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label className="text-gray-300">Username</Label>
                  <Input 
                    defaultValue={userStats.username}
                    className="bg-black/40 border-pink-400/30 text-white"
                  />
                </div>
                <div>
                  <Label className="text-gray-300">Email</Label>
                  <Input 
                    defaultValue={userStats.email}
                    className="bg-black/40 border-pink-400/30 text-white"
                  />
                </div>
                <Button className="neon-button w-full">
                  Update Profile
                </Button>
              </CardContent>
            </Card>
          </div>
        )

      case 'wallet':
        return (
          <div className="space-y-6">
            {/* Balance Card */}
            <Card className="balance-card">
              <CardContent className="p-6 text-center">
                <h3 className="text-lg font-semibold neon-text mb-2">Current Balance</h3>
                <p className="text-3xl font-bold neon-text-purple mb-4">
                  {userStats.currentBalance.toLocaleString()} Baycoins
                </p>
                <Button className="neon-button">
                  <History className="mr-2" size={16} />
                  View Transaction History
                </Button>
              </CardContent>
            </Card>

            {/* Redemption Options */}
            <Card className="neon-glass">
              <CardHeader>
                <CardTitle className="neon-text">Redeem Baycoins</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-3">
                  <Button className="neon-glass border-blue-400/30 hover:border-blue-400/60 justify-start h-auto p-4">
                    <CreditCard className="text-blue-400 mr-3" size={20} />
                    <div className="text-left">
                      <p className="font-semibold text-white">PayPal</p>
                      <p className="text-sm text-gray-400">Min: 1000 Baycoins</p>
                    </div>
                  </Button>
                  
                  <Button className="neon-glass border-orange-400/30 hover:border-orange-400/60 justify-start h-auto p-4">
                    <Bitcoin className="text-orange-400 mr-3" size={20} />
                    <div className="text-left">
                      <p className="font-semibold text-white">Bitcoin</p>
                      <p className="text-sm text-gray-400">Min: 5000 Baycoins</p>
                    </div>
                  </Button>
                  
                  <Button className="neon-glass border-green-400/30 hover:border-green-400/60 justify-start h-auto p-4">
                    <Banknote className="text-green-400 mr-3" size={20} />
                    <div className="text-left">
                      <p className="font-semibold text-white">Bank Transfer</p>
                      <p className="text-sm text-gray-400">Min: 2000 Baycoins</p>
                    </div>
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Recent Transactions */}
            <Card className="neon-glass">
              <CardHeader>
                <CardTitle className="neon-text">Recent Transactions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {transactions.slice(0, 5).map((transaction) => (
                    <div key={transaction.id} className="flex items-center justify-between py-2 border-b border-gray-700 last:border-b-0">
                      <div>
                        <p className="text-white font-medium">{transaction.type}</p>
                        <p className="text-xs text-gray-400">{transaction.date}</p>
                      </div>
                      <div className="text-right">
                        <p className={`font-semibold ${transaction.amount > 0 ? 'text-green-400' : 'text-red-400'}`}>
                          {transaction.amount > 0 ? '+' : ''}{transaction.amount}
                        </p>
                        <Badge className={`text-xs ${
                          transaction.status === 'Completed' 
                            ? 'bg-green-400/20 text-green-400 border-green-400/30'
                            : 'bg-yellow-400/20 text-yellow-400 border-yellow-400/30'
                        }`}>
                          {transaction.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )

      case 'referrals':
        return (
          <div className="space-y-6">
            {/* Referral Stats */}
            <Card className="neon-glass border-green-400/30">
              <CardContent className="p-6 text-center">
                <h3 className="text-lg font-semibold neon-text-green mb-4">Referral Program</h3>
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <p className="text-2xl font-bold neon-text-green">{userStats.referrals}</p>
                    <p className="text-sm text-gray-400">Total Referrals</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold neon-text-green">20%</p>
                    <p className="text-sm text-gray-400">Commission Rate</p>
                  </div>
                </div>
                <p className="text-sm text-gray-400">Earn 20% of your friends' earnings forever!</p>
              </CardContent>
            </Card>

            {/* Referral Code */}
            <Card className="neon-glass">
              <CardHeader>
                <CardTitle className="neon-text">Your Referral Code</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-2">
                  <Input 
                    value={referralCode}
                    readOnly
                    className="bg-black/40 border-green-400/30 text-white"
                  />
                  <Button 
                    size="sm" 
                    onClick={() => copyToClipboard(referralCode)}
                    className="neon-button"
                  >
                    <Copy size={16} />
                  </Button>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Input 
                    value={referralLink}
                    readOnly
                    className="bg-black/40 border-green-400/30 text-white text-sm"
                  />
                  <Button 
                    size="sm" 
                    onClick={() => copyToClipboard(referralLink)}
                    className="neon-button"
                  >
                    <ExternalLink size={16} />
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Referred Users */}
            <Card className="neon-glass">
              <CardHeader>
                <CardTitle className="neon-text">Your Referrals</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {referredUsers.map((user, index) => (
                    <div key={index} className="flex items-center justify-between py-2 border-b border-gray-700 last:border-b-0">
                      <div>
                        <p className="text-white font-medium">{user.username}</p>
                        <p className="text-xs text-gray-400">Joined {user.joined}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-green-400 font-semibold">{user.earnings} earned</p>
                        <p className="text-xs text-gray-400">+{Math.floor(user.earnings * 0.2)} for you</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )

      case 'settings':
        return (
          <div className="space-y-6">
            {/* Notification Settings */}
            <Card className="neon-glass">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Bell className="text-purple-400" size={20} />
                  <span className="neon-text">Notifications</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-white">Push Notifications</span>
                  <Button size="sm" variant="outline" className="border-purple-400/30">Toggle</Button>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-white">Email Updates</span>
                  <Button size="sm" variant="outline" className="border-purple-400/30">Toggle</Button>
                </div>
              </CardContent>
            </Card>

            {/* Privacy Settings */}
            <Card className="neon-glass">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Shield className="text-purple-400" size={20} />
                  <span className="neon-text">Privacy</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-white">Profile Visibility</span>
                  <Button size="sm" variant="outline" className="border-purple-400/30">Public</Button>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-white">Data Sharing</span>
                  <Button size="sm" variant="outline" className="border-purple-400/30">Limited</Button>
                </div>
              </CardContent>
            </Card>

            {/* Other Settings */}
            <Card className="neon-glass">
              <CardHeader>
                <CardTitle className="neon-text">General</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button className="w-full justify-start neon-glass border-blue-400/30 hover:border-blue-400/60">
                  <Globe className="text-blue-400 mr-3" size={20} />
                  Language Settings
                </Button>
                
                <Button className="w-full justify-start neon-glass border-green-400/30 hover:border-green-400/60">
                  <HelpCircle className="text-green-400 mr-3" size={20} />
                  Help & Support
                </Button>
                
                <Button className="w-full justify-start neon-glass border-red-400/30 hover:border-red-400/60">
                  <LogOut className="text-red-400 mr-3" size={20} />
                  Logout
                </Button>
              </CardContent>
            </Card>
          </div>
        )

      default:
        return null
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
        <h1 className="text-2xl font-bold neon-text-pink mb-2">Profile</h1>
        <p className="text-gray-400">Manage your account and settings</p>
      </motion.div>

      {/* Profile Toolbar */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <Card className="neon-glass">
          <CardContent className="p-2">
            <div className="flex items-center justify-around">
              {tabs.map((tab) => {
                const Icon = tab.icon
                const isActive = activeTab === tab.id
                
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex flex-col items-center space-y-1 p-3 rounded-lg transition-all duration-300 ${
                      isActive 
                        ? `${tab.color} nav-icon` 
                        : 'text-gray-400 hover:text-gray-300'
                    }`}
                  >
                    <Icon 
                      size={20} 
                      className={`transition-all duration-300 ${
                        isActive ? 'scale-110' : 'scale-100'
                      }`}
                    />
                    <span className="text-xs font-medium">{tab.label}</span>
                  </button>
                )
              })}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Content Area */}
      <motion.div
        key={activeTab}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        {renderProfileContent()}
      </motion.div>
    </div>
  )
}

export default Profile

