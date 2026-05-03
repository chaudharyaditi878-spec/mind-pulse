// Mock Data Service for MindPulse Production-Level Dashboard
export const getDashboardData = () => {
  return {
    user: {
      name: 'Sarah Chen',
      semester_week: 5,
      current_date: 'May 3rd, 2026',
    },
    metrics: {
      sleep: {
        avg_hours: 6.5,
        target: 8,
        difference: -1.5,
        history: [7, 6.5, 6, 7.5, 6.5, 6, 6.5] // last 7 days
      },
      mood: {
        today: 7,
        yesterday: 6,
        trend: 'up'
      },
      tasks: {
        pending_count: 8,
        due_soon: 3,
        completion_rate: 75 // %
      },
      streak: {
        current: 7,
        history: [true, true, true, true, true, true, true], // last 7 days
        points: 450,
        weekly_progress: 85 // %
      }
    },
    stress: {
      current_score: 68,
      history: [45, 52, 65, 68, 70, 68, 68], // last 7 days (simulating 3+ days of elevated stress)
      trend_days_elevated: 4
    },
    schedule: [
      { time: '09:00 AM', activity: 'Deep Work: Research Paper', tag: 'FOCUS', type: 'focus' },
      { time: '11:30 AM', activity: 'Mandatory Recovery Break', tag: 'WELLNESS', type: 'break' },
      { time: '01:00 PM', activity: 'Cognitive Science Lecture', tag: 'ACADEMIC', type: 'academic' },
      { time: '03:30 PM', activity: 'Nature Walk (AI Recommended)', tag: 'RECOVERY', type: 'break' },
    ],
    music: {
      listening_time: '2.4h',
      late_night_usage: true,
      last_played: 'Deep Focus - Beta Waves'
    }
  };
};

export const getTieredRecommendations = (stressScore, metrics) => {
  const categories = {
    priority: [],
    academic: [],
    mindfulness: []
  };

  if (stressScore < 30) {
    categories.priority = [
      { title: 'Tackle Your Hardest Task', tag: 'OPPORTUNITY', desc: 'Low stress is your superpower — use it for deep work.', color: '#7C3AED' },
      { title: 'Set a Stretch Goal', tag: 'GROWTH', desc: 'Push your limits today.', color: '#3B82F6' },
      { title: 'Help a Peer', tag: 'SOCIAL', desc: 'Positive energy is contagious.', color: '#22C55E' }
    ];
    categories.academic = [
      { title: 'Get Ahead', desc: 'Work on assignments due next week.' },
      { title: 'Practice Problems', desc: 'Reinforce complex concepts.' }
    ];
  } else if (stressScore <= 70) {
    categories.priority = [
      { title: 'Focus on Top 3 Tasks', tag: 'BALANCE', desc: 'Efficiency over volume.', color: '#F59E0B' },
      { title: 'Take Structured Breaks', tag: 'RECOVERY', desc: 'Use the 50/10 rule.', color: '#22C55E' },
      { title: 'Avoid Overcommitment', tag: 'CAUTION', desc: 'Keep your plate manageable.', color: '#F59E0B' }
    ];
    categories.academic = [
      { title: 'Review Weak Areas', desc: 'Focus on quality over speed.' }
    ];
  } else {
    categories.priority = [
      { title: 'Reduce Workload', tag: 'CRITICAL', desc: 'Postpone non-essential tasks.', color: '#EF4444' },
      { title: 'Take Extended Break', tag: 'RECOVERY', desc: 'Your brain needs 30+ mins rest.', color: '#22C55E' },
      { title: 'Prioritize Rest', tag: 'URGENT', desc: 'End your day earlier tonight.', color: '#EF4444' }
    ];
    categories.academic = [
      { title: 'Focus on Essentials Only', desc: 'Identify critical deadlines.' }
    ];
  }

  // Mindfulness logic
  if (metrics.mood < 4) {
    categories.mindfulness.push({ title: 'Short Meditation', desc: 'Reset your emotional state.' });
    categories.mindfulness.push({ title: 'Digital Detox', desc: 'Unplug for 1 hour.' });
  } else {
    categories.mindfulness.push({ title: 'Creative Outlet', desc: 'Journaling or sketching.' });
    categories.mindfulness.push({ title: 'Maintain Momentum', desc: 'Stick to your current routine.' });
  }
  
  return categories;
};

export const getWeeklyChallenge = () => {
  return {
    title: '7-Day Mindfulness Streak',
    progress: 5,
    total: 7,
    points: 150
  };
};

export const getRecommendations = (data) => {
  const recs = [];
  if (data.stress.current_score > 60) {
    recs.push({
      id: 1,
      type: 'warning',
      text: 'Your stress levels are elevated. Prioritize 15-min breaks between tasks.',
      action: 'Schedule Breaks'
    });
  }
  if (data.metrics.sleep.avg_hours < 7) {
    recs.push({
      id: 2,
      type: 'primary',
      text: 'Sleep average is below target. Prioritize rest tonight to avoid burnout.',
      action: 'Set Sleep Goal'
    });
  }
  return recs;
};

export const getStressAnalysisData = () => {
  const history = Array.from({ length: 28 }, (_, i) => {
    if (i > 18) return Math.floor(Math.random() * 30) + 10;
    return Math.floor(Math.random() * 60) + 20;
  });

  return {
    currentScore: 28,
    contributors: [
      { label: 'Sleep Deficit', value: 15, color: '#3B82F6' },
      { label: 'Task Overload', value: 45, color: '#F59E0B' },
      { label: 'Mood Impact', value: 20, color: '#22C55E' },
      { label: 'Screen Time', value: 65, color: '#EF4444' },
    ],
    history: history,
    insights: {
      isDecreasing: true,
      sleepStable: true,
      moodStable: true,
      spikes: false
    }
  };
};

export const generateSchedule = (stressScore, preferences) => {
  const baseBlocks = [
    { time: '06:30 AM', activity: 'Early Rise + Exercise', tag: 'Exercise', color: '#EF4444' },
    { time: '08:00 AM', activity: 'Deep Focus Study', tag: 'Study', color: '#F59E0B' },
    { time: '10:30 AM', activity: 'Short Break', tag: 'Break', color: '#22C55E' },
    { time: '11:00 AM', activity: 'Intensive Study', tag: 'Study', color: '#F59E0B' },
    { time: '01:00 PM', activity: 'Lunch', tag: 'Self-care', color: '#7C3AED' },
    { time: '02:00 PM', activity: 'Group Study', tag: 'Study', color: '#F59E0B' },
    { time: '05:00 PM', activity: 'Sports / Social', tag: 'Exercise', color: '#EF4444' },
    { time: '07:00 PM', activity: 'Evening Study', tag: 'Study', color: '#F59E0B' },
    { time: '10:00 PM', activity: 'Reward Time', tag: 'Self-care', color: '#7C3AED' },
    { time: '11:00 PM', activity: 'Sleep', tag: 'Sleep', color: '#22C55E' },
  ];

  if (stressScore > 70) {
    return baseBlocks.map(block => {
      if (block.tag === 'Study') {
        return { ...block, activity: `Light Review: ${block.activity}`, tag: 'Break', color: '#22C55E' };
      }
      return block;
    });
  } else if (stressScore < 30) {
    return baseBlocks.map(block => {
      if (block.tag === 'Break') {
        return { ...block, activity: 'Sprint Block', tag: 'Study', color: '#F59E0B' };
      }
      return block;
    });
  }

  return baseBlocks;
};
