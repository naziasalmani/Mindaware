import React, { useState } from 'react';
import { ArrowLeft, TrendingUp, Calendar, Shield, AlertCircle, Phone, MessageCircle, Settings, Bell, Eye, EyeOff, Heart, Brain, Moon, Wind, Gamepad2, Music } from 'lucide-react';

// Parent Dashboard Component - Accepts real user data as props
function ParentDashboard({ 
  onBack, 
  userName = "User",
  userAge = 18,
  activityData = {},
  onToggleMonitoring 
}) {
  const [particles] = useState(
    Array.from({ length: 15 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      duration: Math.random() * 4 + 3,
      delay: Math.random() * 2
    }))
  );

  const [selectedPeriod, setSelectedPeriod] = useState('week');
  const [showDetails, setShowDetails] = useState(true);
  const [monitoringEnabled, setMonitoringEnabled] = useState(true);

  // Calculate last active time
  const getLastActive = () => {
    if (!activityData.recentActivities || activityData.recentActivities.length === 0) {
      return "No recent activity";
    }
    
    const lastActivity = activityData.recentActivities[0];
    if (lastActivity.timestamp) {
      const now = new Date();
      const activityTime = new Date(lastActivity.timestamp);
      const diffMs = now - activityTime;
      const diffMins = Math.floor(diffMs / 60000);
      const diffHours = Math.floor(diffMs / 3600000);
      const diffDays = Math.floor(diffMs / 86400000);
      
      if (diffMins < 60) return `${diffMins} minutes ago`;
      if (diffHours < 24) return `${diffHours} hours ago`;
      return `${diffDays} days ago`;
    }
    return lastActivity.time || "Recently";
  };

  // Calculate weekly stats from activity data
  const calculateWeeklyStats = () => {
    const activities = activityData.recentActivities || [];
    const now = new Date();
    const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    
    const weeklyActivities = activities.filter(activity => {
      if (!activity.timestamp) return true; // Include if no timestamp
      const activityDate = new Date(activity.timestamp);
      return activityDate >= weekAgo;
    });

    const stats = {
      relaxSessions: 0,
      breathingExercises: 0,
      meditationMinutes: 0,
      sleepStoriesListened: 0,
      gamesPlayed: 0,
      chatSessions: 0
    };

    weeklyActivities.forEach(activity => {
      const text = activity.text.toLowerCase();
      
      if (text.includes('meditation') || text.includes('meditat')) {
        stats.relaxSessions++;
        // Extract minutes if mentioned
        const minuteMatch = text.match(/(\d+)\s*min/);
        if (minuteMatch) {
          stats.meditationMinutes += parseInt(minuteMatch[1]);
        } else {
          stats.meditationMinutes += 10; // Default 10 minutes
        }
      }
      
      if (text.includes('breathing') || text.includes('breath')) {
        stats.breathingExercises++;
      }
      
      if (text.includes('sleep') || text.includes('story')) {
        stats.sleepStoriesListened++;
      }
      
      if (text.includes('game') || text.includes('played')) {
        stats.gamesPlayed++;
      }
      
      if (text.includes('chat') || text.includes('session')) {
        stats.chatSessions++;
      }
    });

    return stats;
  };

  // Process mood data from the last 7 days
  const processMoodData = () => {
    const moodLog = activityData.moodLog || [];
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const today = new Date();
    
    const last7Days = Array.from({ length: 7 }, (_, i) => {
      const date = new Date(today);
      date.setDate(date.getDate() - (6 - i));
      const dayName = days[date.getDay()];
      
      // Find mood for this day
      const dateStr = date.toISOString().split('T')[0];
      const moodEntry = moodLog.find(m => m.date === dateStr);
      
      if (moodEntry) {
        return {
          day: dayName,
          mood: moodEntry.mood,
          emoji: moodEntry.emoji
        };
      }
      
      return {
        day: dayName,
        mood: 'unknown',
        emoji: '❓'
      };
    });
    
    return last7Days;
  };

  // Calculate mood trend
  const getMoodTrend = () => {
    const moodLog = activityData.moodLog || [];
    if (moodLog.length === 0) return "No mood data yet";
    
    const recentMoods = moodLog.slice(0, 7);
    const moodCounts = {
      'Great': 0,
      'Good': 0,
      'Struggling': 0,
      'Difficult': 0
    };
    
    recentMoods.forEach(mood => {
      if (mood.mood in moodCounts) {
        moodCounts[mood.mood]++;
      }
    });
    
    const dominant = Object.entries(moodCounts).reduce((a, b) => 
      moodCounts[a[0]] > moodCounts[b[0]] ? a : b
    );
    
    if (dominant[1] === 0) return "No mood data yet";
    if (dominant[0] === 'Great') return "Mostly Great";
    if (dominant[0] === 'Good') return "Mostly Good";
    if (dominant[0] === 'Struggling') return "Having Some Struggles";
    if (dominant[0] === 'Difficult') return "Facing Difficulties";
    
    return "Mostly Calm";
  };

  // Get icon for activity type
  const getActivityIcon = (text) => {
    const textLower = text.toLowerCase();
    if (textLower.includes('meditation') || textLower.includes('meditat')) return Brain;
    if (textLower.includes('breathing') || textLower.includes('breath')) return Wind;
    if (textLower.includes('sleep') || textLower.includes('story')) return Moon;
    if (textLower.includes('chat') || textLower.includes('session')) return MessageCircle;
    if (textLower.includes('game') || textLower.includes('played')) return Gamepad2;
    if (textLower.includes('music') || textLower.includes('listening')) return Music;
    return Heart;
  };

  // Format recent activities with icons
  const getRecentActivities = () => {
    const activities = activityData.recentActivities || [];
    return activities.slice(0, 5).map(activity => ({
      type: activity.icon || 'general',
      title: activity.text,
      time: activity.time,
      icon: getActivityIcon(activity.text)
    }));
  };

  // Generate alert based on activity patterns
  const generateAlert = () => {
    const weeklyStats = calculateWeeklyStats();
    const totalActivities = Object.values(weeklyStats).reduce((a, b) => a + b, 0);
    
    if (totalActivities === 0) {
      return {
        type: 'warning',
        message: 'Your child hasn\'t used any wellness features this week. Consider encouraging them to try the app.',
        severity: 'medium'
      };
    }
    
    if (totalActivities >= 15) {
      return {
        type: 'success',
        message: 'Your child has been very consistent with wellness activities this week! Great progress!',
        severity: 'low'
      };
    }
    
    if (totalActivities >= 7) {
      return {
        type: 'info',
        message: 'Your child has been maintaining regular wellness activities.',
        severity: 'low'
      };
    }
    
    return {
      type: 'info',
      message: 'Your child is starting to build healthy wellness habits.',
      severity: 'low'
    };
  };

  const child = {
    name: userName,
    age: userAge,
    lastActive: getLastActive(),
    weeklyStats: calculateWeeklyStats(),
    moodTrend: getMoodTrend(),
    moodData: processMoodData(),
    recentActivities: getRecentActivities(),
    alert: generateAlert()
  };

  const handleToggleMonitoring = () => {
    const newState = !monitoringEnabled;
    setMonitoringEnabled(newState);
    if (onToggleMonitoring) {
      onToggleMonitoring(newState);
    }
  };

  const emergencyContacts = [
    { name: 'Drug De-addiction Helpline', number: '14446', available: '24/7' },
    { name: 'Mental Wellness Support', number: '9152987821', available: '24/7' },
    { name: 'Emergency Services', number: '112', available: '24/7' }
  ];

  // Demo: If no activityData provided, show sample data
  const hasRealData = activityData && (
    activityData.recentActivities?.length > 0 || 
    activityData.moodLog?.length > 0
  );

  const parentTips = [
    {
      title: 'Common Stress Signs',
      content: [
        'Changes in sleep patterns',
        'Withdrawal from family activities',
        'Mood swings or irritability',
        'Loss of interest in hobbies',
        'Changes in eating habits'
      ]
    },
    {
      title: 'Healthy Communication Tips',
      content: [
        'Listen without judgment',
        'Ask open-ended questions',
        'Validate their feelings',
        'Avoid lecturing or criticizing',
        'Share your own experiences appropriately'
      ]
    },
    {
      title: 'Coping Strategies to Encourage',
      content: [
        'Regular physical exercise',
        'Mindfulness and meditation',
        'Creative expression (art, music, writing)',
        'Time in nature',
        'Connecting with supportive friends'
      ]
    }
  ];

  return (
    <div className="relative w-full min-h-screen overflow-auto bg-gradient-to-br from-blue-400 via-purple-400 to-purple-600">
      {/* Floating Particles */}
      {particles.map(particle => (
        <div
          key={particle.id}
          className="fixed rounded-full bg-white opacity-40 pointer-events-none"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            animation: `float ${particle.duration}s ease-in-out infinite`,
            animationDelay: `${particle.delay}s`
          }}
        />
      ))}

      <div className="relative z-10 pb-24">
        {/* Header */}
        <div className="pt-8 pb-6 px-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button 
                onClick={onBack}
                className="w-10 h-10 rounded-full bg-white bg-opacity-20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-opacity-30 transition-all">
                <ArrowLeft className="w-5 h-5" />
              </button>
              <div>
                <h1 className="text-2xl font-bold text-white">Parent Dashboard</h1>
                <p className="text-white text-sm opacity-90">Supporting Your Child's Well-Being</p>
              </div>
            </div>
            <button className="w-10 h-10 rounded-full bg-white bg-opacity-20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-opacity-30 transition-all">
              <Settings className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Child Overview Card */}
        <div className="mx-6 mb-6">
          <div className="bg-white bg-opacity-20 backdrop-blur-md rounded-3xl p-6 shadow-lg border border-white border-opacity-30">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-white bg-opacity-30 flex items-center justify-center">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-white">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                    <circle cx="12" cy="7" r="4"/>
                  </svg>
                </div>
                <div>
                  <h3 className="text-white text-xl font-bold">{child.name}</h3>
                  <p className="text-white text-sm opacity-90">Age: {child.age}</p>
                  <p className="text-white text-xs opacity-80">Last Active: {child.lastActive}</p>
                </div>
              </div>
              <button
                onClick={handleToggleMonitoring}
                className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all ${
                  monitoringEnabled
                    ? 'bg-green-500 text-white'
                    : 'bg-gray-400 text-white'
                }`}
              >
                {monitoringEnabled ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                <span className="text-xs font-semibold">
                  {monitoringEnabled ? 'Monitoring On' : 'Monitoring Off'}
                </span>
              </button>
            </div>

            {monitoringEnabled && (
              <div className="bg-white bg-opacity-10 rounded-xl p-3">
                <p className="text-white text-xs opacity-90">
                  <Shield className="w-4 h-4 inline mr-1" />
                  Privacy: Only wellness activity summaries are shared. Personal conversations remain private.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Alert Banner */}
        <div className="mx-6 mb-6">
          <div className={`rounded-2xl p-4 shadow-lg border-2 backdrop-blur-md ${
            child.alert.severity === 'high' 
              ? 'bg-red-500 bg-opacity-30 border-red-400'
              : child.alert.severity === 'medium'
              ? 'bg-yellow-500 bg-opacity-30 border-yellow-400'
              : 'bg-blue-500 bg-opacity-30 border-blue-400'
          } border-opacity-50`}>
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-white flex-shrink-0 mt-0.5" />
              <p className="text-white text-sm font-medium">{child.alert.message}</p>
            </div>
          </div>
        </div>

        {!hasRealData && (
          <div className="mx-6 mb-6">
            <div className="bg-yellow-500 bg-opacity-30 border-2 border-yellow-400 border-opacity-50 rounded-2xl p-4 shadow-lg backdrop-blur-md">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-white flex-shrink-0 mt-0.5" />
                <p className="text-white text-sm font-medium">
                  📊 <strong>Demo Mode:</strong> This is showing sample data. Real user activity will appear here once your child starts using the app.
                </p>
              </div>
            </div>
          </div>
        )}

        {monitoringEnabled ? (
          <>
            {/* Period Selector */}
            <div className="mx-6 mb-4">
              <div className="bg-white bg-opacity-20 backdrop-blur-md rounded-full p-1 flex gap-1">
                <button
                  onClick={() => setSelectedPeriod('week')}
                  className={`flex-1 py-2 px-4 rounded-full font-semibold transition-all ${
                    selectedPeriod === 'week'
                      ? 'bg-white text-purple-600'
                      : 'text-white'
                  }`}
                >
                  This Week
                </button>
                <button
                  onClick={() => setSelectedPeriod('month')}
                  className={`flex-1 py-2 px-4 rounded-full font-semibold transition-all ${
                    selectedPeriod === 'month'
                      ? 'bg-white text-purple-600'
                      : 'text-white'
                  }`}
                >
                  This Month
                </button>
              </div>
            </div>

            {/* Weekly Wellness Summary */}
            <div className="mx-6 mb-6">
              <div className="bg-white bg-opacity-20 backdrop-blur-md rounded-3xl p-5 shadow-lg border border-white border-opacity-30">
                <h3 className="text-white text-lg font-bold mb-4">Weekly Wellness Summary</h3>
                
                <div className="space-y-4">
                  {/* Relax Sessions */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-white text-sm font-medium">Relax Sessions</span>
                      <span className="text-white text-sm font-bold">{child.weeklyStats.relaxSessions}/14</span>
                    </div>
                    <div className="w-full bg-white bg-opacity-20 rounded-full h-2">
                      <div 
                        className="h-full bg-green-400 rounded-full transition-all"
                        style={{ width: `${(child.weeklyStats.relaxSessions / 14) * 100}%` }}
                      />
                    </div>
                  </div>

                  {/* Breathing Tools */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-white text-sm font-medium">Breathing Tools</span>
                      <span className="text-white text-sm font-bold">{child.weeklyStats.breathingExercises}/14</span>
                    </div>
                    <div className="w-full bg-white bg-opacity-20 rounded-full h-2">
                      <div 
                        className="h-full bg-blue-400 rounded-full transition-all"
                        style={{ width: `${(child.weeklyStats.breathingExercises / 14) * 100}%` }}
                      />
                    </div>
                  </div>

                  {/* Meditation Use */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-white text-sm font-medium">Meditation Use</span>
                      <span className="text-white text-sm font-bold">{child.weeklyStats.meditationMinutes} min</span>
                    </div>
                    <div className="w-full bg-white bg-opacity-20 rounded-full h-2">
                      <div 
                        className="h-full bg-purple-400 rounded-full transition-all"
                        style={{ width: `${(child.weeklyStats.meditationMinutes / 60) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Mood Trend */}
            <div className="mx-6 mb-6">
              <div className="bg-white bg-opacity-20 backdrop-blur-md rounded-3xl p-5 shadow-lg border border-white border-opacity-30">
                <h3 className="text-white text-lg font-bold mb-4">Mood Trend (Optional)</h3>
                
                <div className="flex items-center justify-center gap-3 mb-4">
                  {child.moodData.map((data, idx) => (
                    <div key={idx} className="flex flex-col items-center">
                      <div className="w-10 h-10 rounded-full bg-white bg-opacity-20 flex items-center justify-center mb-1">
                        <span className="text-xl">{data.emoji}</span>
                      </div>
                      <span className="text-white text-xs opacity-80">{data.day}</span>
                    </div>
                  ))}
                </div>

                <div className="bg-white bg-opacity-10 rounded-xl p-3 text-center">
                  <p className="text-white text-sm">
                    <strong>Weekly Status:</strong> {child.moodTrend}
                  </p>
                </div>
              </div>
            </div>

            {/* Recent Activities */}
            <div className="mx-6 mb-6">
              <div className="bg-white bg-opacity-20 backdrop-blur-md rounded-3xl p-5 shadow-lg border border-white border-opacity-30">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-white text-lg font-bold">Recent Activities</h3>
                  <button
                    onClick={() => setShowDetails(!showDetails)}
                    className="text-white text-sm underline"
                  >
                    {showDetails ? 'Hide' : 'Show'}
                  </button>
                </div>

                {showDetails && (
                  <div className="space-y-3">
                    {child.recentActivities.map((activity, idx) => {
                      const Icon = activity.icon;
                      return (
                        <div 
                          key={idx}
                          className="flex items-center gap-3 p-3 bg-white bg-opacity-10 rounded-xl"
                        >
                          <div className="w-10 h-10 rounded-full bg-white bg-opacity-20 flex items-center justify-center">
                            <Icon className="w-5 h-5 text-white" />
                          </div>
                          <div className="flex-1">
                            <p className="text-white text-sm font-medium">{activity.title}</p>
                            <p className="text-white text-xs opacity-80">{activity.time}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </>
        ) : (
          <div className="mx-6 mb-6">
            <div className="bg-white bg-opacity-20 backdrop-blur-md rounded-3xl p-8 text-center shadow-lg border border-white border-opacity-30">
              <EyeOff className="w-16 h-16 text-white mx-auto mb-4 opacity-80" />
              <h3 className="text-white text-xl font-bold mb-2">Monitoring Disabled</h3>
              <p className="text-white opacity-90 mb-4">
                Enable monitoring to see your child's wellness activity summary.
              </p>
              <p className="text-white text-sm opacity-80">
                Note: Personal conversations with the chatbot are always private, even with monitoring enabled.
              </p>
            </div>
          </div>
        )}

        {/* Helpful Insights for Parents */}
        <div className="mx-6 mb-6">
          <div className="bg-white bg-opacity-20 backdrop-blur-md rounded-3xl p-5 shadow-lg border border-white border-opacity-30">
            <h3 className="text-white text-lg font-bold mb-4">Helpful Insights for Parents</h3>
            
            <div className="space-y-4">
              {parentTips.map((tip, idx) => (
                <details key={idx} className="group">
                  <summary className="flex items-center justify-between cursor-pointer p-3 bg-white bg-opacity-10 rounded-xl hover:bg-opacity-20 transition-all">
                    <span className="text-white font-semibold">{tip.title}</span>
                    <svg 
                      className="w-5 h-5 text-white transition-transform group-open:rotate-180" 
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </summary>
                  <div className="mt-2 p-3 bg-white bg-opacity-5 rounded-xl">
                    <ul className="text-white text-sm space-y-2">
                      {tip.content.map((item, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-green-300 mt-1">•</span>
                          <span className="opacity-90">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </div>

        {/* Emergency & Support */}
        <div className="mx-6 mb-6">
          <div className="bg-white bg-opacity-20 backdrop-blur-md rounded-3xl p-5 shadow-lg border border-white border-opacity-30">
            <h3 className="text-white text-lg font-bold mb-4 flex items-center gap-2">
              <Phone className="w-5 h-5" />
              Emergency & Support
            </h3>
            
            <div className="space-y-3">
              {emergencyContacts.map((contact, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-4 bg-white bg-opacity-10 rounded-xl hover:bg-opacity-20 transition-all cursor-pointer"
                >
                  <div>
                    <p className="text-white font-semibold">{contact.name}</p>
                    <p className="text-white text-sm opacity-80">{contact.available}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-white font-bold text-lg">{contact.number}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 p-4 bg-white bg-opacity-10 rounded-xl">
              <p className="text-white text-sm font-semibold mb-2">When to seek professional help:</p>
              <ul className="text-white text-xs space-y-1 opacity-90">
                <li>• Sudden behavioral changes</li>
                <li>• Withdrawal from social activities</li>
                <li>• Talk of self-harm or suicide</li>
                <li>• Suspected substance use</li>
                <li>• Severe mood swings</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Educational Resources */}
        <div className="mx-6 mb-6">
          <div className="bg-white bg-opacity-20 backdrop-blur-md rounded-3xl p-5 shadow-lg border border-white border-opacity-30">
            <h3 className="text-white text-lg font-bold mb-4">Resources for Parents</h3>
            
            <div className="space-y-3">
              <button className="w-full p-4 bg-white bg-opacity-10 rounded-xl hover:bg-opacity-20 transition-all text-left">
                <p className="text-white font-semibold mb-1">Understanding Teen Addiction</p>
                <p className="text-white text-xs opacity-80">Learn the warning signs and risk factors</p>
              </button>
              
              <button className="w-full p-4 bg-white bg-opacity-10 rounded-xl hover:bg-opacity-20 transition-all text-left">
                <p className="text-white font-semibold mb-1">Parent Support Groups</p>
                <p className="text-white text-xs opacity-80">Connect with other parents in similar situations</p>
              </button>
              
              <button className="w-full p-4 bg-white bg-opacity-10 rounded-xl hover:bg-opacity-20 transition-all text-left">
                <p className="text-white font-semibold mb-1">Family Therapy Options</p>
                <p className="text-white text-xs opacity-80">Find qualified therapists in your area</p>
              </button>
            </div>
          </div>
        </div>

        {/* Privacy & Consent Information */}
        <div className="mx-6 mb-6">
          <div className="bg-white bg-opacity-20 backdrop-blur-md rounded-2xl p-4 shadow-lg border border-white border-opacity-30">
            <div className="flex items-start gap-3">
              <Shield className="w-5 h-5 text-white flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="text-white font-semibold mb-2">Privacy & Your Child's Data</h4>
                <p className="text-white text-xs opacity-90 leading-relaxed">
                  We respect your child's privacy. The dashboard shows only wellness activity summaries and mood trends (if shared). 
                  Private conversations with the chatbot are never accessible to parents or anyone else. 
                  Your child can disable parent monitoring at any time from their settings.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Logout Button */}
        <div className="mx-6 mb-6">
          <button 
            onClick={onBack}
            className="w-full bg-white bg-opacity-20 backdrop-blur-md rounded-full p-4 shadow-lg border border-white border-opacity-30 hover:bg-opacity-30 transition-all">
            <span className="text-white text-lg font-semibold">Logout</span>
          </button>
        </div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0) translateX(0);
          }
          25% {
            transform: translateY(-25px) translateX(15px);
          }
          50% {
            transform: translateY(-15px) translateX(-15px);
          }
          75% {
            transform: translateY(-35px) translateX(8px);
          }
        }
      `}</style>
    </div>
  );
}

export default ParentDashboard;
