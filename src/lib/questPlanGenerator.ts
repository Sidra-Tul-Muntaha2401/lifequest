import { Goal, GoalFormData, Milestone, Mission } from '../types';

export function generateRealisticQuestPlan(formData: GoalFormData): Omit<Goal, 'id' | 'createdAt'> {
  const { title, category, experienceLevel, desiredOutcome, targetDate, weeklyHours, dailyMinutes, challenges } = formData;

  const milestonesData: {
    title: string;
    description: string;
    targetWeek: number;
    missions: {
      title: string;
      description: string;
      instructions: string[];
      estimatedMinutes: number;
      difficulty: 'Easy' | 'Medium' | 'Hard' | 'Epic';
      completionCriteria: string;
      xpReward: number;
      resources: string[];
    }[];
  }[] = [];

  // Generate category-tailored milestone roadmap
  if (category === 'Fitness' || category === 'Health') {
    milestonesData.push(
      {
        title: 'Phase I: Base Aerobic & Habit Calibration',
        description: 'Establish foundational consistency, movement patterns, and baseline measurements.',
        targetWeek: 1,
        missions: [
          {
            title: 'Baseline Assessment & Gear Audit',
            description: 'Record resting heart rate, baseline performance metrics, and prepare hydration/gear.',
            instructions: [
              'Conduct a 15-minute diagnostic test or easy movement trial.',
              'Log starting weight/metrics in your quest journal.',
              'Set out workout gear the evening prior to eliminate friction.',
            ],
            estimatedMinutes: Math.min(dailyMinutes, 30),
            difficulty: 'Easy',
            completionCriteria: 'Logged baseline metrics and completed initial movement audit.',
            xpReward: 60,
            resources: ['Hydration tracker guidelines', 'Dynamic stretching routine guide'],
          },
          {
            title: 'Aerobic Zone 2 Foundation Run/Walk',
            description: 'Complete a conversational-pace steady state endurance session.',
            instructions: [
              'Warm up with 5 minutes of dynamic hip openers and calf activation.',
              'Maintain a steady pace where you can speak a full sentence comfortably.',
              'Cool down with 5 minutes of hamstring & quad stretches.',
            ],
            estimatedMinutes: Math.min(dailyMinutes, 45),
            difficulty: 'Medium',
            completionCriteria: 'Sustained target heart-rate movement without stopping.',
            xpReward: 80,
            resources: ['Zone 2 Heart Rate Calculation Formula'],
          },
          {
            title: 'Mobility & Core Stability Ritual',
            description: 'Strengthen stabilizing muscles to prevent injury and accelerate recovery.',
            instructions: [
              'Perform 3 sets of 45-second planks and 12 glute bridges.',
              'Complete 10 minutes of deep hip flexor and thoracic spine mobility.',
              'Hydrate with electrolytes post-workout.',
            ],
            estimatedMinutes: Math.min(dailyMinutes, 35),
            difficulty: 'Medium',
            completionCriteria: 'Completed all 3 core sets and logged recovery notes.',
            xpReward: 75,
            resources: ['Core Stability for Longevity Video Breakdown'],
          },
        ],
      },
      {
        title: 'Phase II: Progressive Overload & Power Endurance',
        description: 'Increase volume, introduce tempo intervals, and adapt to elevated output.',
        targetWeek: 2,
        missions: [
          {
            title: 'Interval Velocity Ladder',
            description: 'Execute high-intensity intervals followed by disciplined active recovery.',
            instructions: [
              '5 minutes warmup at easy effort.',
              '5 rounds: 2 minutes brisk tempo / 1 minute slow recovery jog.',
              '5 minutes cooldown walk.',
            ],
            estimatedMinutes: Math.min(dailyMinutes, 40),
            difficulty: 'Hard',
            completionCriteria: 'Completed all 5 intervals with consistent pacing.',
            xpReward: 110,
            resources: ['High-Intensity Interval Pacing Guidelines'],
          },
          {
            title: 'Full-Body Resistance Anchor',
            description: 'Compound resistance training to fortify joints, ligaments, and metabolic rate.',
            instructions: [
              'Perform bodyweight or weighted squats, pushups, and pull/row variations.',
              'Focus on 3-second eccentric descent on every repetition.',
              'Log total volume completed.',
            ],
            estimatedMinutes: Math.min(dailyMinutes, 45),
            difficulty: 'Medium',
            completionCriteria: 'Finished 4 compound circuits with disciplined form.',
            xpReward: 95,
            resources: ['Form Perfection Primer'],
          },
          {
            title: 'Active Recovery & Micronutrient Optimization',
            description: 'Gentle 25-minute recovery walk and anti-inflammatory nutrition prep.',
            instructions: [
              'Take an outdoor nature walk without digital distractions.',
              'Prepare high-protein, nutrient-dense recovery meal with leafy greens.',
              'Reflect on energy levels.',
            ],
            estimatedMinutes: Math.min(dailyMinutes, 30),
            difficulty: 'Easy',
            completionCriteria: 'Completed recovery walk and prepped nutrition.',
            xpReward: 70,
            resources: ['Sleep and Athletic Recovery Protocol'],
          },
        ],
      },
      {
        title: 'Phase III: Peak Performance & Milestone Benchmark',
        description: 'Test your progress against initial benchmarks and lock in long-term discipline.',
        targetWeek: 3,
        missions: [
          {
            title: 'Simulation Trial Run',
            description: 'Simulate 80% of your target challenge under real conditions.',
            instructions: [
              'Prepare pre-workout fueling 90 minutes prior.',
              'Pace yourself conservatively in the first half.',
              'Finish strong with controlled breathing.',
            ],
            estimatedMinutes: Math.max(dailyMinutes, 50),
            difficulty: 'Hard',
            completionCriteria: 'Completed trial distance or volume within target split.',
            xpReward: 140,
            resources: ['Race Day & Test Day Mental Playbook'],
          },
          {
            title: 'The Final Benchmark Ascent',
            description: 'Official milestone test measuring your progress against Day 1 baseline.',
            instructions: [
              'Execute benchmark protocol at maximum focused effort.',
              'Compare splits and metrics with initial diagnostic.',
              'Celebrate your athletic transformation in your quest journal.',
            ],
            estimatedMinutes: Math.max(dailyMinutes, 60),
            difficulty: 'Epic',
            completionCriteria: 'New personal record set and verified against initial metrics.',
            xpReward: 200,
            resources: ['Post-Peak Recovery & Long-term Habit Anchoring'],
          },
        ],
      }
    );
  } else if (category === 'Learning' || category === 'Career') {
    milestonesData.push(
      {
        title: 'Phase I: Mental Models & Core Principles',
        description: 'Deconstruct fundamental concepts, build foundational vocabulary, and set up your workspace.',
        targetWeek: 1,
        missions: [
          {
            title: 'Curriculum Blueprint & Environment Setup',
            description: `Map out high-impact study resources and configure a distraction-free environment for ${title}.`,
            instructions: [
              'Gather 2 authoritative books, documentation guides, or video series.',
              'Set up a dedicated project repo, notebook, or workspace directory.',
              'Summarize the core 20% of concepts that generate 80% of practical results.',
            ],
            estimatedMinutes: Math.min(dailyMinutes, 35),
            difficulty: 'Easy',
            completionCriteria: 'Workspace ready and high-priority study index outlined.',
            xpReward: 65,
            resources: ['Feynman Technique Learning Guide', 'Pareto Principle in Skill Acquisition'],
          },
          {
            title: 'Deep Concept Deconstruction (Feynman Session)',
            description: 'Master the top 3 foundational pillars by explaining them in plain, simple terms.',
            instructions: [
              'Read 20 pages or watch the core foundational lecture.',
              'Write a concise 1-page summary explaining the concepts to a 10-year-old.',
              'Identify gaps where your explanation is unclear and review the source material.',
            ],
            estimatedMinutes: Math.min(dailyMinutes, 45),
            difficulty: 'Medium',
            completionCriteria: 'Clear written summary explaining the 3 core pillars.',
            xpReward: 85,
            resources: ['First Principles Thinking Framework'],
          },
          {
            title: 'Hands-on "Hello World" Prototype',
            description: 'Translate theoretical knowledge into an immediate working mini-project.',
            instructions: [
              'Build a functional small-scale sample exercising the core principles.',
              'Test edge cases and verify expected outcomes.',
              'Document 3 key insights learned from trial and error.',
            ],
            estimatedMinutes: Math.min(dailyMinutes, 50),
            difficulty: 'Medium',
            completionCriteria: 'Working prototype executing without fatal flaws.',
            xpReward: 90,
            resources: ['Active Recall & Deliberate Practice Checklist'],
          },
        ],
      },
      {
        title: 'Phase II: Applied Practice & Problem-Solving Lab',
        description: 'Tackle real-world challenges, handle complexity, and develop intuitive muscle memory.',
        targetWeek: 2,
        missions: [
          {
            title: 'Dissecting Real-World Case Studies',
            description: 'Analyze how top industry leaders or practitioners solve the exact challenges you face.',
            instructions: [
              'Break down a published case study or production codebase/system.',
              'Note 3 architectural or tactical decisions that stood out.',
              'Draft an alternative approach you would take based on your current knowledge.',
            ],
            estimatedMinutes: Math.min(dailyMinutes, 40),
            difficulty: 'Medium',
            completionCriteria: 'Annotated teardown of a real-world case study completed.',
            xpReward: 95,
            resources: ['Reverse Engineering Mastery'],
          },
          {
            title: 'The Pressure-Cooker Challenge',
            description: 'Solve an unscripted problem without looking at tutorials or immediate answers.',
            instructions: [
              'Pick a challenge prompt that stretches your current comfort zone.',
              'Spend 25 minutes attempting solutions using first principles before looking at hints.',
              'Refactor and write a post-mortem on what clicked.',
            ],
            estimatedMinutes: Math.min(dailyMinutes, 55),
            difficulty: 'Hard',
            completionCriteria: 'Solved challenge and wrote concise solution rationale.',
            xpReward: 125,
            resources: ['Debugging & Critical Thinking Heuristics'],
          },
          {
            title: 'Peer Review & Synthesis Brief',
            description: 'Synthesize your week of learning into an artifact you can share or publish.',
            instructions: [
              'Create a concise presentation, GitHub documentation, or LinkedIn/blog article.',
              'Solicit feedback from a peer, mentor, or AI Coach.',
              'Revise based on feedback.',
            ],
            estimatedMinutes: Math.min(dailyMinutes, 45),
            difficulty: 'Medium',
            completionCriteria: 'Completed public or peer-ready artifact.',
            xpReward: 100,
            resources: ['Learning in Public Handbook'],
          },
        ],
      },
      {
        title: 'Phase III: Capstone Masterwork & Certification',
        description: 'Deliver a comprehensive, polished portfolio-grade outcome that proves your mastery.',
        targetWeek: 3,
        missions: [
          {
            title: 'Capstone Architecture & Rapid Implementation',
            description: 'Build the centerpiece project or portfolio piece demonstrating your full skill set.',
            instructions: [
              'Draft the spec and wireframes/outlines for your capstone project.',
              'Implement core functionality with modular, clean architecture.',
              'Test rigorously against the desired outcome criteria.',
            ],
            estimatedMinutes: Math.max(dailyMinutes, 60),
            difficulty: 'Hard',
            completionCriteria: 'Feature-complete capstone project running smoothly.',
            xpReward: 160,
            resources: ['Production Readiness & Polish Guidelines'],
          },
          {
            title: 'The Grand Demonstration & Goal Completion',
            description: 'Present, deploy, or submit your capstone to finalize your adventure victory.',
            instructions: [
              'Conduct final QA inspection and package project deliverables.',
              'Record a 3-minute video walkthrough or publish live deliverables.',
              'Celebrate your triumph and reflect on how far you have progressed!',
            ],
            estimatedMinutes: Math.max(dailyMinutes, 60),
            difficulty: 'Epic',
            completionCriteria: 'Published capstone live with full documentation.',
            xpReward: 220,
            resources: ['Portfolio Presentation Best Practices'],
          },
        ],
      }
    );
  } else {
    // Productivity / Personal Growth / Other
    milestonesData.push(
      {
        title: 'Phase I: Ritual Design & Environment Architecture',
        description: 'Remove friction, establish ruthless clarity, and initiate momentum.',
        targetWeek: 1,
        missions: [
          {
            title: 'Friction Audit & Keystone Routine Blueprint',
            description: 'Identify the top 3 bottlenecks sabotaging consistency and design an antidote.',
            instructions: [
              'List every distraction or barrier you encountered over the past 7 days.',
              'Formulate a 10-minute non-negotiable morning keystone ritual.',
              'Prepare your physical and digital space to make starting effortless.',
            ],
            estimatedMinutes: Math.min(dailyMinutes, 30),
            difficulty: 'Easy',
            completionCriteria: 'Written friction audit and keystone routine designed.',
            xpReward: 60,
            resources: ['Atomic Habits Implementation Playbook'],
          },
          {
            title: 'The 48-Hour Focused Flow Experiment',
            description: 'Execute two consecutive days of uninterrupted deep-work sprints.',
            instructions: [
              'Set a timer for a single 45-minute focused block with notifications muted.',
              'Work exclusively on your primary objective without switching tabs.',
              'Log how quickly mental resistance dissolved after minute 5.',
            ],
            estimatedMinutes: Math.min(dailyMinutes, 45),
            difficulty: 'Medium',
            completionCriteria: 'Completed focused deep work block without interruptions.',
            xpReward: 85,
            resources: ['Deep Work Protocol by Cal Newport'],
          },
          {
            title: 'Weekly Retrospective & Pacing Calibration',
            description: 'Review energy levels, celebrate early wins, and adjust weekly targets.',
            instructions: [
              'Score your focus on a scale of 1-10 across the week.',
              'Highlight 1 unexpected victory and 1 obstacle overcome.',
              'Lock in calendar slots for the upcoming week.',
            ],
            estimatedMinutes: Math.min(dailyMinutes, 30),
            difficulty: 'Easy',
            completionCriteria: 'Completed weekly retro log and locked next week calendar.',
            xpReward: 70,
            resources: ['Agile Sprint Retrospective for Personal Goals'],
          },
        ],
      },
      {
        title: 'Phase II: The Crucible of Consistency',
        description: 'Test your system against stress, unexpected interruptions, and low-motivation days.',
        targetWeek: 2,
        missions: [
          {
            title: 'Emergency "Minimum Viable Action" Protocol',
            description: 'Create and test your 5-minute fallback plan for chaotic or exhausting days.',
            instructions: [
              'Define the smallest possible version of your goal habit (e.g., 5 min reading/stretching).',
              'Execute this micro-version and verify that showing up preserves your streak.',
              'Record the mental feeling of never breaking the chain.',
            ],
            estimatedMinutes: Math.min(dailyMinutes, 25),
            difficulty: 'Medium',
            completionCriteria: 'Micro-action protocol tested and codified.',
            xpReward: 80,
            resources: ['The "Never Miss Twice" Rule'],
          },
          {
            title: 'High-Leverage Breakthrough Sprint',
            description: 'Tackle the single highest-value action you have been procrastinating on.',
            instructions: [
              'Pick the task that produces maximum relief once completed.',
              'Tackle it first thing in the morning before email or messages.',
              'Log completion and observe your elevated cognitive energy.',
            ],
            estimatedMinutes: Math.min(dailyMinutes, 50),
            difficulty: 'Hard',
            completionCriteria: 'Highest-friction task successfully completed.',
            xpReward: 120,
            resources: ['Eat That Frog Action Matrix'],
          },
          {
            title: 'System Optimization & Energy Audit',
            description: 'Optimize sleep, nutrition, and boundaries to sustain long-term output.',
            instructions: [
              'Audit sleep schedule and evening wind-down routine.',
              'Establish a firm digital cutoff time 60 minutes before bed.',
              'Evaluate weekly output vs cognitive fatigue.',
            ],
            estimatedMinutes: Math.min(dailyMinutes, 30),
            difficulty: 'Medium',
            completionCriteria: 'Digital boundary protocol in place and logged.',
            xpReward: 85,
            resources: ['Circadian Rhythm & Energy Management'],
          },
        ],
      },
      {
        title: 'Phase III: Mastery, Systemization & Grand Victory',
        description: 'Lock in permanent transformation and celebrate your full goal conquest.',
        targetWeek: 3,
        missions: [
          {
            title: 'System Automation & Standard Operating Procedure',
            description: 'Document your personal operating system so this success runs on autopilot.',
            instructions: [
              'Write a concise 1-page playbook summarizing your habits and triggers.',
              'Set recurring calendar rituals or automated reminders.',
              'Commit to the identity change: you are now someone who executes this naturally.',
            ],
            estimatedMinutes: Math.min(dailyMinutes, 45),
            difficulty: 'Hard',
            completionCriteria: 'Personal operating playbook documented.',
            xpReward: 140,
            resources: ['Identity-Based Habit Formation'],
          },
          {
            title: 'The Final Quest: Milestone Victory Celebration',
            description: 'Cross the finish line of your quest, inspect results, and claim your victory.',
            instructions: [
              'Compare your current state with your Day 1 baseline.',
              'Write your victory reflection in the quest log.',
              'Unlock your Demigod achievement and share your journey!',
            ],
            estimatedMinutes: Math.max(dailyMinutes, 60),
            difficulty: 'Epic',
            completionCriteria: 'Goal desired outcome fully reached and verified.',
            xpReward: 200,
            resources: ['Long-term Mastery Horizon Roadmap'],
          },
        ],
      }
    );
  }

  // Construct full nested milestones and missions with unique IDs
  const goalId = 'goal_' + Date.now();
  const milestones: Milestone[] = milestonesData.map((m, mIdx) => {
    const milestoneId = `milestone_${goalId}_${mIdx + 1}`;
    const missions: Mission[] = m.missions.map((mis, misIdx) => {
      // First mission of first milestone is available by default; others locked
      const status = mIdx === 0 && misIdx === 0 ? 'available' : 'locked';
      return {
        id: `mis_${milestoneId}_${misIdx + 1}`,
        milestoneId,
        title: mis.title,
        description: mis.description,
        instructions: mis.instructions,
        estimatedMinutes: mis.estimatedMinutes,
        difficulty: mis.difficulty,
        completionCriteria: mis.completionCriteria,
        xpReward: mis.xpReward,
        status,
        resources: mis.resources,
        order: misIdx + 1,
      };
    });

    return {
      id: milestoneId,
      goalId,
      order: mIdx + 1,
      title: m.title,
      description: m.description,
      targetWeek: m.targetWeek,
      missions,
      completed: false,
    };
  });

  return {
    title,
    category,
    experienceLevel,
    desiredOutcome,
    targetDate,
    weeklyHours,
    dailyMinutes,
    challenges,
    isAIGenerated: false, // will be true if came from server Gemini
    aiSummary: `An adventure roadmap designed to guide you from ${experienceLevel} to achieving "${desiredOutcome}" with ~${weeklyHours}h weekly investment. Broken down into ${milestones.length} distinct milestones and ${milestones.reduce((acc, m) => acc + m.missions.length, 0)} strategic quests.`,
    estimatedTotalWeeks: milestones.length,
    milestones,
    status: 'active',
  };
}
