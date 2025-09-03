'use client';

import { useState, useEffect } from 'react';
import { Card, CardHeader, CardContent } from './ui/Card';
import { Button } from './ui/Button';
import { DollarSign, TrendingUp, Clock, Users, Play, Download } from 'lucide-react';
import { formatEarnings } from '@/app/lib/utils';
import { motion } from 'framer-motion';

interface RoyaltyData {
  totalEarnings: number;
  monthlyEarnings: number;
  totalPlays: number;
  activeRemixes: number;
  recentActivity: Array<{
    id: string;
    title: string;
    earnings: number;
    plays: number;
    date: string;
  }>;
}

export function RoyaltyDashboard() {
  const [royaltyData, setRoyaltyData] = useState<RoyaltyData>({
    totalEarnings: 125.50,
    monthlyEarnings: 23.75,
    totalPlays: 1847,
    activeRemixes: 12,
    recentActivity: [
      {
        id: '1',
        title: 'Ethereal Synthwave - Summer Mix',
        earnings: 5.25,
        plays: 342,
        date: '2024-01-15'
      },
      {
        id: '2',
        title: 'Urban Beats - Night Remix',
        earnings: 3.50,
        plays: 187,
        date: '2024-01-14'
      },
      {
        id: '3',
        title: 'Cinematic Theme - Epic Version',
        earnings: 7.80,
        plays: 156,
        date: '2024-01-13'
      }
    ]
  });

  const stats = [
    {
      title: 'Total Earnings',
      value: formatEarnings(royaltyData.totalEarnings),
      icon: DollarSign,
      change: '+12.5%',
      color: 'text-green-600'
    },
    {
      title: 'This Month',
      value: formatEarnings(royaltyData.monthlyEarnings),
      icon: TrendingUp,
      change: '+8.3%',
      color: 'text-blue-600'
    },
    {
      title: 'Total Plays',
      value: royaltyData.totalPlays.toLocaleString(),
      icon: Play,
      change: '+15.2%',
      color: 'text-purple-600'
    },
    {
      title: 'Active Remixes',
      value: royaltyData.activeRemixes,
      icon: Users,
      change: '+2',
      color: 'text-orange-600'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="relative overflow-hidden">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted">{stat.title}</p>
                    <p className="text-2xl font-bold">{stat.value}</p>
                  </div>
                  <div className={`p-2 rounded-lg ${stat.color} bg-opacity-10`}>
                    <stat.icon className={`w-6 h-6 ${stat.color}`} />
                  </div>
                </div>
                <div className="flex items-center mt-4">
                  <span className="text-sm font-medium text-green-600">{stat.change}</span>
                  <span className="text-sm text-muted ml-2">from last month</span>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Recent Activity */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">Recent Activity</h3>
              <Button variant="outline" size="sm">
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {royaltyData.recentActivity.map((activity, index) => (
                <motion.div
                  key={activity.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
                >
                  <div className="flex-1">
                    <h4 className="font-medium">{activity.title}</h4>
                    <div className="flex items-center space-x-4 text-sm text-muted mt-1">
                      <span className="flex items-center">
                        <Play className="w-3 h-3 mr-1" />
                        {activity.plays} plays
                      </span>
                      <span className="flex items-center">
                        <Clock className="w-3 h-3 mr-1" />
                        {new Date(activity.date).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold text-green-600">
                      {formatEarnings(activity.earnings)}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Payout Information */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
      >
        <Card className="border-primary/20 bg-primary/5">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-semibold text-primary">Next Payout</h4>
                <p className="text-sm text-muted mt-1">
                  Scheduled for the 1st of next month
                </p>
                <p className="text-2xl font-bold mt-2">
                  {formatEarnings(royaltyData.monthlyEarnings)}
                </p>
              </div>
              <div className="text-right">
                <Button className="bg-primary hover:bg-primary/90">
                  Request Early Payout
                </Button>
                <p className="text-xs text-muted mt-2">
                  2% fee applies for early payouts
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
