export const PILLARS = [
  {
    id: 'faith',
    number: 1,
    name: 'Faith',
    subtitle: 'The Foundation of Identity & Purpose',
    shortName: 'Faith',
    question:
      'How connected am I to the Divine Spirit of the CREATOR within me daily? Do I pause, pray, listen, and receive guidance consistently?',
    color: '#3E1A5E',
    fiveYearPrompt: 'In 5 years I want my Faith to look like:',
    reflectionQuestions: [
      'Who am I when all roles and titles are stripped away?',
      'What pain have I overcome that gives me wisdom to help others?',
      'What daily practices will strengthen my connection to my higher self?',
    ],
  },
  {
    id: 'fitness',
    number: 2,
    name: 'Fitness',
    subtitle: 'Strength for the Journey Ahead',
    shortName: 'Fitness',
    question:
      'Do I move my body at least 3x weekly? Do I nourish myself with whole foods and hydrate daily? How would I rate my physical vitality and energy?',
    color: '#1B5E3A',
    fiveYearPrompt: 'In 5 years I want my Fitness to look like:',
    reflectionQuestions: [
      'What daily movement will I commit to for my energy and vitality?',
      'What daily practice will help me quiet my mind and hear my inner voice?',
      'What patterns in my family health history should I be aware of?',
    ],
  },
  {
    id: 'family',
    number: 3,
    name: 'Family',
    subtitle: 'My First Ministry & Legacy Seedbed',
    shortName: 'Family',
    question:
      'Do I have a clearly written family mission or vision? Do family members understand it? Do I intentionally spend quality time with my spouse, children, and loved ones each week?',
    color: '#8B1E24',
    fiveYearPrompt: 'In 5 years I want my Family to look like:',
    reflectionQuestions: [
      'What is the purpose my family exists to fulfill?',
      'Which core values will guide my family (e.g. integrity, faith, excellence)?',
      'What empowering beliefs will I install to create a wealthy family identity?',
    ],
  },
  {
    id: 'finance',
    number: 4,
    name: 'Finance',
    subtitle: "Building Your Family's Economic System",
    shortName: 'Finance',
    question:
      'Do I manage money with clarity and purpose? Do I have goals, savings, investments, and a plan for financial independence within 5–10 years? Have I documented how I earn, save, donate, invest, and build wealth?',
    color: '#B8961E',
    fiveYearPrompt: 'In 5 years I want my Finance to look like (F.I.R.E. / investments / income):',
    reflectionQuestions: [
      'What skills or gifts can create income for my family?',
      'What system will I use to manage EVERY income that enters my home?',
      'What is my target F.I.R.E. Year and monthly passive income goal?',
    ],
  },
  {
    id: 'fun',
    number: 5,
    name: 'Fun + Fulfillment',
    subtitle: 'Creating a Life That Feeds the Soul',
    shortName: 'Fun',
    question:
      'Do I intentionally engage in activities that bring me joy, ease, and inner fulfillment each week?',
    color: '#D97706',
    fiveYearPrompt: 'In 5 years I want my Fun & Fulfillment to look like:',
    reflectionQuestions: [
      'What activities, moments, or environments genuinely lift my spirit?',
      'What small, consistent weekly habits keep me joyful and emotionally full?',
      'What creative outlets make me feel alive?',
    ],
  },
  {
    id: 'future',
    number: 6,
    name: 'Future (Legacy)',
    subtitle: 'Documenting What Will Outlive Me',
    shortName: 'Future',
    question:
      'Am I clear about the legacy I am consciously creating? Do I have a documented set of success steps that I live by and teach my children or community? Am I excited about the next 5 years?',
    color: '#5A2B82',
    fiveYearPrompt: 'In 5 years I want my Future/Legacy to look like:',
    reflectionQuestions: [
      'What do I want my family name to be known for?',
      'What must be protected, documented, or structured legally (Will & Estate)?',
      'In one sentence: what will outlive me because I lived?',
    ],
  },
  {
    id: 'friends',
    number: 7,
    name: 'Friends',
    subtitle: 'Your Destiny Lifters Circle',
    shortName: 'Friends',
    question:
      'Do I have uplifting, growth-minded friends — destiny lifters — Does my network of friends challenge, expand, and elevate my vision?',
    color: '#0F766E',
    fiveYearPrompt: 'In 5 years I want my Friends/Network to look like:',
    reflectionQuestions: [
      'Who are the 5 people I spend the most time with and how do they influence me?',
      'Who elevates my purpose vs. who drains my energy?',
      'What one action will I take in the next 30 days to curate a higher circle?',
    ],
  },
];

export const INSTITUTIONAL_PATHWAY = [
  {
    phase: '1. Assess',
    cost: 'GYD $5M',
    scope: '120 ranks · 2 days',
    description:
      'Baseline Operational Financial Readiness Assessment across the 7 F’s to uncover stress drivers, vulnerabilities, and immediate support priorities.',
  },
  {
    phase: '2. Equip',
    cost: 'GYD $15M',
    scope: 'Customisation & Activation',
    description:
      'Customise the digital system using baseline findings and launch each rank’s personalised Five-Year Financial Security Roadmap.',
  },
  {
    phase: '3. Embed & Measure',
    cost: 'GYD $10M',
    scope: '12-Month Licence (500–1,000 ranks)',
    description:
      'Put the roadmap into practice with monthly micro-lessons (~1 hr/mo), weekly check-ins, quarterly reinforcement, and anonymised leadership reporting.',
  },
];

export const MODULES_12_MONTH = [
  {
    month: 1,
    title: 'Big Vision + Identity + Roadmap Activation',
    pillar: 'All 7 F’s',
    takeaway: 'Confirm the five-year vision, starting position, and first 90-day priorities.',
    quarterly: false,
    duration: '~35 min + Live Zoom',
    videos: [
      { title: 'Video #1: A Letter to the Enrollees', duration: '2 min', mediaKey: 'm1_letter' },
      { title: 'Video #2: Financial Identity — Poor, Middle, Rich', duration: '8 min', mediaKey: 'm1_identity' },
      { title: 'Video #3: Money Management Foundations', duration: '5 min', mediaKey: 'm1_money' },
    ],
    worksheets: ['7 F’s Assessment & Clarity', 'Pillar Priority Order', 'Create My Q.T.R.'],
    actionPlan: 'Your Financial Identity & 90-Day Focus Plan',
    zoomSessions: ['1. Big Picture & Identity (60 min)', '2. Rapid 90-Day Focus Plan (60 min)'],
    prompts: [
      'What is your 5-Year Big Vision across the 7 F’s?',
      'Which 3 pillars require your highest focus over the next 90 days?',
    ],
    pedagogicalGuide: {
      framing:
        'Most professionals work diligently Monday to Friday yet live financially by default rather than intentional design. Module 1 establishes your baseline across all 7 pillars, shifts your financial identity, and converts your 5-year vision into concrete 90-day priorities.',
      lessons: [
        {
          title: 'Living by Design vs. Living by Default',
          body: 'Work is a gift and a means to an end—not the end itself. Without a documented blueprint, urgent expenses and daily routines dictate your future. Intentional design aligns your time, energy, and income with the legacy you want to leave.',
        },
        {
          title: 'Financial Identity: Poor, Middle, Rich Mindsets',
          body: 'Income alone does not create wealth—identity and stewardship do. Shifting from survival spending or lifestyle inflation toward asset-building habits transforms how every paycheck serves your family.',
        },
        {
          title: 'Quality Time Remaining (Q.T.R.) & 90-Day Focus',
          body: 'Calculating Q.T.R. (Aspirational Lifespan − Current Age) creates healthy urgency. Paired with a Rapid 90-Day Focus Plan, it turns overwhelming 5-year goals into three measurable weekly habits.',
        },
      ],
    },
  },
  {
    month: 2,
    title: 'Faith + Personal Values',
    pillar: 'Faith',
    takeaway: 'Connect values to financial choices; review the first quarter.',
    quarterly: false,
    duration: '~25 min + Live Zoom',
    videos: [
      { title: 'Spiritual Identity, Divine Alignment & Purpose', duration: '6 min', mediaKey: 'm2_spiritual' },
      { title: '5-Year Spiritual Focus', duration: '5 min', mediaKey: 'm2_focus' },
    ],
    worksheets: ['Joy, Pain & Lessons by Decade'],
    actionPlan: 'My Next 5-Year Spiritual Focus Plan',
    zoomSessions: ['3. Spiritual Identity, Divine Alignment, Purpose (60 min)', '4. My Next 5-Year Spiritual Focus (60 min)'],
    prompts: [
      'Who am I when all roles and titles are stripped away?',
      'What pain have I overcome that gives me wisdom to help others?',
      'What daily practices will strengthen my connection to my higher self?',
    ],
    pedagogicalGuide: {
      framing:
        'Faith is the foundation of identity and purpose. When financial decisions are disconnected from core values, stress and impulsive spending take over. This module anchors your money habits in spiritual clarity and long-term purpose.',
      lessons: [
        {
          title: 'Identity Beyond Titles & Possessions',
          body: 'Separating self-worth from rank, job title, or material display builds emotional resilience under workplace pressure and prevents status-driven debt.',
        },
        {
          title: 'Joy, Pain & Lessons by Decade',
          body: 'Examining past seasons of adversity reveals resilience patterns and gifts you already carry—turning personal lessons into wisdom that guides future financial choices.',
        },
      ],
    },
  },
  {
    month: 3,
    title: 'Fitness + Recovery',
    pillar: 'Fitness',
    takeaway: 'Build an affordable routine that supports work and financial goals.',
    quarterly: true,
    duration: '30–33 min (Sample Lesson)',
    videos: [
      { title: 'Intro Video', duration: '90 sec', mediaKey: 'm3_intro' },
      { title: 'Movement, Vitality, and Daily Energy', duration: '10 min', mediaKey: 'm3_fitness' },
      { title: 'Meditation, Mindfulness, and Stillness (Recovery)', duration: '10 min', mediaKey: 'm3_recovery' },
      { title: 'Nutrition, Hydration, Detox & Wellness Rhythms', duration: '4 min', mediaKey: 'm3_nutrition' },
      { title: 'Understanding Family Health History', duration: '4 min', mediaKey: 'm3_health_history' },
    ],
    worksheets: ['Fitness Worksheet (Downloadable PDF)', 'Recovery Worksheet (Downloadable PDF)'],
    worksheetFiles: ['m3_fitness', 'm3_recovery'],
    actionPlan: 'Family Health History & Long-Term Wellbeing Plan',
    zoomSessions: ['5. Fitness, Recovery, Nutrition with Guest Experts (60 min)', '6. Family Health History & Long-Term Wellbeing Plan (60 min)'],
    prompts: [
      'Movement & Vitality: What daily movement will I commit to for my energy?',
      'Meditation & Stillness: What daily practice will help me quiet my mind and hear my inner voice?',
      'Family Health History: What patterns in my family health history should I take preventive steps for?',
    ],
    pedagogicalGuide: {
      framing:
        'Your body is the primary vehicle carrying your career, family responsibilities, and 5-year financial plan. Preventable health crises are one of the fastest ways to derail household savings. This module builds an affordable, shift-friendly vitality and recovery routine.',
      lessons: [
        {
          title: 'Movement, Vitality & Daily Energy (3x Weekly Rule)',
          body: 'Consistent, zero-cost physical movement (at least 3 times per week) boosts cognitive focus on duty, lowers chronic stress, and reduces long-term medical expenses.',
        },
        {
          title: 'Meditation, Mindfulness & Stress Recovery',
          body: 'High-pressure roles require intentional recovery. A 10-minute daily stillness or prayer rhythm resets the nervous system and prevents burnout-driven financial mistakes.',
        },
        {
          title: 'Preventive Nutrition & Family Health History',
          body: 'Hydration, whole foods, and mapping hereditary health risks allow you to act preventively today—protecting both your lifespan (Q.T.R.) and your family’s financial stability.',
        },
      ],
    },
  },
  {
    month: 4,
    title: 'Family',
    pillar: 'Family',
    takeaway: 'Agree on household money responsibilities and emergency priorities.',
    quarterly: false,
    duration: '~30 min + Live Zoom',
    videos: [
      { title: 'Purpose, Mission, Family Vision & Generational Values', duration: '5 min' },
      { title: 'Defining Success for My Family', duration: '4 min' },
      { title: 'Family Wealth Identity & Legacy Brand (Skill Identification)', duration: '5 min' },
      { title: 'Strengthening Bonds and Structure', duration: '4 min' },
    ],
    worksheets: ['Purpose & Mission of My Family', 'My Family Wealth Identity & Legacy Brand'],
    actionPlan: 'Household Money & Emergency Responsibilities Charter',
    zoomSessions: ['7. Family Mission & Wealth Identity (60 min)', '8. Household Structure & Accountability (60 min)'],
    prompts: [
      'What is our family’s mission in this generation?',
      'What empowering beliefs will I install to replace limiting beliefs about money?',
      'What routines or systems will strengthen family unity and money accountability?',
    ],
    pedagogicalGuide: {
      framing:
        'Financial readiness is rarely achieved alone—household alignment is essential. When partners and family members share a clear mission and agreed emergency priorities, money stops being a source of silent conflict.',
      lessons: [
        {
          title: 'Family Mission & Generational Values',
          body: 'Articulating a one-sentence Family Mission and Legacy Brand turns abstract values (integrity, discipline, stewardship) into shared household standards.',
        },
        {
          title: 'Skill Identification: Skill Is Wealth',
          body: 'Every household member carries skills and talents that can strengthen family resilience. Documenting and cultivating those skills creates multi-generational capability.',
        },
      ],
    },
  },
  {
    month: 5,
    title: 'Finance + Stability',
    pillar: 'Finance',
    takeaway: 'Build a cash-flow routine; identify debt commitments and a savings action.',
    quarterly: false,
    duration: '~35 min + F.I.R.E. Builder',
    hasFireCalculator: true,
    videos: [
      { title: "Family's Economic System & Family Financial Vision", duration: '6 min', mediaKey: 'm5_economic_system' },
      { title: 'How Do I Earn — Skills, Purpose & Gifts', duration: '6 min', mediaKey: 'm5_earn' },
      { title: 'How Do I Manage — My Stewardship System', duration: '6 min', mediaKey: 'm5_manage' },
      { title: 'How Do I Invest & Vehicles for Wealth Creation', duration: '10 min', mediaKey: 'm5_invest' },
    ],
    worksheets: ['Family Economic System & Vision', 'My Stewardship System', 'Multiplying the Family Tree'],
    worksheetFiles: ['m5_fire_roadmap'],
    actionPlan: '5-Year Roadmap to F.I.R.E.',
    zoomSessions: ['9. Family Economic System (60 min)', '10. Earning, Managing, and Investing (60 min)'],
    prompts: [
      'How Do I Earn: What skills or gifts can create additional income for my family?',
      'How Do I Manage: What system will I use to manage EVERY income that enters my home?',
      'How Do I Invest: How will I divide every income (Tithe, Save, Spend, Donate, Invest)?',
    ],
    pedagogicalGuide: {
      framing:
        'This is the economic engine of the 7 F’s Framework. You will move from reactive paycheck-to-paycheck management to a documented Stewardship System (Earn → Manage → Invest) anchored by your personal F.I.R.E. target.',
      lessons: [
        {
          title: 'Your Stewardship System (Before You Scale)',
          body: 'Every dollar entering your home needs a predefined assignment—Tithe/Give, Save, Invest, and Spend—using automated transfers or structured envelopes so discipline does not rely on willpower.',
        },
        {
          title: 'The F.I.R.E. Formula & Wealth Vehicles',
          body: 'Financial Independence means your income-producing assets (Real Estate, Business, Investments, IP) cover your monthly living expenses. Calculating your exact F.I.R.E. number makes retirement readiness tangible.',
        },
      ],
    },
  },
  {
    month: 6,
    title: 'Friends + Support',
    pillar: 'Friends',
    takeaway: 'Practise financial boundaries; review support needs and midyear progress.',
    quarterly: true,
    duration: '~25 min + Midyear Review',
    videos: [{ title: 'Destiny Lifters Circle', duration: '6 min' }],
    worksheets: ['Evaluating My Influence Network'],
    actionPlan: 'My Commitment to Curating a Higher Circle',
    zoomSessions: ['11. Destiny Lifters Circle (60 min)', '12. Evaluating My Influence Network & Midyear Review (60 min)'],
    prompts: [
      'Who are the 5 people I spend the most time with and how do they influence my habits?',
      'Who elevates my purpose vs. who consistently drains my energy?',
      'One action I will take in the next 30 days to curate a higher circle:',
    ],
    pedagogicalGuide: {
      framing:
        'Your peer environment silently shapes your spending, borrowing, and ambition. At the midyear mark, this module helps you audit your influence network, set healthy financial boundaries, and surround yourself with Destiny Lifters.',
      lessons: [
        {
          title: 'Evaluating Your Influence Network',
          body: 'Review the 5 people you spend the most time with. Identify who challenges you to grow and practice clear, respectful boundaries with relationships that trigger unplanned spending or emotional drain.',
        },
        {
          title: 'Building a Legacy Support Community',
          body: 'Long-term financial transformation thrives on accountability. Pairing with growth-minded allies keeps your 90-day commitments alive through busy work seasons.',
        },
      ],
    },
  },
  {
    month: 7,
    title: 'Fun + Fulfillment',
    pillar: 'Fun + Fulfillment',
    takeaway: 'Plan meaningful enjoyment within the roadmap’s spending priorities.',
    quarterly: false,
    duration: '~25 min + Live Zoom',
    videos: [{ title: 'Creating a Life that Feeds the Soul', duration: '10 min' }],
    worksheets: ['My Weekly Rhythms of Happiness', 'My Creative Expressions', 'Restorative Activities That Nourish My Spirit'],
    actionPlan: 'My Long-Term Fulfillment Lifestyle (Family Fun Rituals)',
    zoomSessions: ['13. Weekly Rhythms of Happiness (60 min)', '14. Restorative Activities (60 min)'],
    prompts: [
      'What small, consistent weekly habits keep me joyful and emotionally full?',
      'What affordable family fun & fulfillment rituals can we build without derailing our budget?',
    ],
    pedagogicalGuide: {
      framing:
        'A financial plan built purely on deprivation eventually breaks. Sustainable wealth-building intentionally budgets for joy, creative expression, and family rituals that feed the soul without sabotaging savings.',
      lessons: [
        {
          title: 'Weekly Rhythms of Happiness',
          body: 'Designing low-cost, high-meaning weekly rituals (family dinners, nature walks, creative hobbies) eliminates the urge for expensive "stress-relief" impulse purchases.',
        },
      ],
    },
  },
  {
    month: 8,
    title: 'Future + Legacy',
    pillar: 'Future (Legacy)',
    takeaway: 'Review retirement preparedness and investment and asset readiness.',
    quarterly: false,
    duration: '~35 min + Live Zoom',
    videos: [
      { title: 'Family Legacy Brand + Impact', duration: '6 min' },
      { title: "My Life's Dominant Assignment", duration: '5 min' },
      { title: 'The Next Chapter After The Workforce', duration: '6 min' },
      { title: 'Legacy Impact Project', duration: '5 min' },
    ],
    worksheets: ['Will & Estate Priorities', 'Inheritance Design for My Children'],
    worksheetFiles: ['m8_legacy_blueprint'],
    actionPlan: 'My Generational Blueprint + Legacy Statement',
    zoomSessions: ['15. Family Legacy Brand (60 min)', '16. After Employment / Retirement (60 min)'],
    prompts: [
      'Will & Estate Priorities: What must be protected, documented, or structured legally?',
      'Inheritance Design: What do I want future generations to inherit—financially, spiritually, intellectually?',
      'In one sentence: what will outlive me because I lived?',
    ],
    pedagogicalGuide: {
      framing:
        'True financial readiness extends beyond your active service years. Module 8 prepares you for life after the workforce and ensures your assets, values, and instructions are legally and clearly documented for the next generation.',
      lessons: [
        {
          title: 'The Next Chapter After the Workforce',
          body: 'Planning early for post-service income, healthcare, and purposeful engagement prevents the sudden financial and identity shock many retirees face.',
        },
        {
          title: 'Will, Estate & Generational Blueprint',
          body: 'Documenting beneficiaries, asset records, and your Family Legacy Statement ensures your children never have to start from zero or navigate avoidable legal confusion.',
        },
      ],
    },
  },
  {
    month: 9,
    title: 'Finance + Resilience',
    pillar: 'Finance',
    takeaway: 'Strengthen the emergency plan; review debt and savings progress.',
    quarterly: true,
    duration: '~30 min + Q3 Reassessment',
    videos: [{ title: 'Financial Sustainability: Emergency, Debt & Savings Check', duration: '8 min' }],
    worksheets: ['Emergency Planning Check', 'Debt & Savings Progress Check'],
    actionPlan: '90-Day Resilience & Debt Reduction Sprint',
    zoomSessions: ['17. Emergency Planning (60 min)', '18. Debt & Savings (60 min)'],
    prompts: [
      'How many months of essential household expenses does my emergency fund currently cover?',
      'Which debt commitment will I eliminate or restructure in the next 90 days?',
    ],
    pedagogicalGuide: {
      framing:
        'Resilience is the difference between a temporary setback and a financial crisis. In Q3, we audit your emergency buffer and accelerate high-interest debt elimination.',
      lessons: [
        {
          title: 'Emergency Buffer & Debt Elimination Sprint',
          body: 'Separating your emergency reserve from daily spending accounts and targeting one priority debt at a time measurably reduces workplace financial stress.',
        },
      ],
    },
  },
  {
    month: 10,
    title: 'Apply All Seven Fs',
    pillar: 'All 7 F’s',
    takeaway: 'Test the roadmap against a realistic work or household disruption.',
    quarterly: false,
    duration: '~30 min + Stress-Test Simulation',
    videos: [{ title: "Applying All Seven F's Under Pressure", duration: '7 min' }],
    worksheets: ['Household & Shift Disruption Stress-Test'],
    actionPlan: 'Disruption Contingency Protocol',
    zoomSessions: ['19. Real-World Disruption Simulation (60 min)', '20. Adjusting Your 7F System (60 min)'],
    prompts: [
      'If a sudden shift change or household emergency occurred tomorrow, which pillar would break first?',
      'What contingency rule will protect my family’s cash flow and peace under pressure?',
    ],
    pedagogicalGuide: {
      framing:
        'A roadmap is only as strong as its performance under real-world pressure. Module 10 runs a practical stress-test across all 7 pillars to expose and reinforce weak points.',
      lessons: [
        {
          title: 'Operational Stress-Testing Across All 7 Pillars',
          body: 'Simulating an unexpected medical bill, deployment, or income delay reveals how well your Faith, Fitness, Family, Finance, and Friends systems support each other.',
        },
      ],
    },
  },
  {
    month: 11,
    title: 'Close Priority Gaps',
    pillar: 'All 7 F’s',
    takeaway: 'Address one evidence-based gap and prepare next-year milestones.',
    quarterly: false,
    duration: '~25 min + Live Zoom',
    videos: [{ title: 'Next Year Preparation', duration: '10 min' }],
    worksheets: ['Evidence-Based Gap Closure Worksheet'],
    actionPlan: 'Year-2 Milestones & Priority Gap Closure',
    zoomSessions: ['21. Closing Priority Gaps (60 min)', '22. Preparing Year-2 Milestones (60 min)'],
    prompts: [
      'Based on your monthly progress reports, what is the #1 unresolved gap to close before Month 12?',
      'What are your top 3 measurable milestones for Year 2?',
    ],
    pedagogicalGuide: {
      framing:
        'Using the evidence from your previous 10 months of check-ins and scores, Module 11 focuses intensely on closing your single highest-priority gap before annual reassessment.',
      lessons: [
        {
          title: 'Evidence-Based Gap Closure',
          body: 'Reviewing your longitudinal 7 F’s trend highlights where habits stuck and where friction remains—allowing targeted, realistic Year-2 milestones.',
        },
      ],
    },
  },
  {
    month: 12,
    title: 'Annual Review + Renewal',
    pillar: 'All 7 F’s',
    takeaway: 'Reassess readiness; update the five-year roadmap and create the next 90-day plan.',
    quarterly: true,
    duration: '~40 min + Annual Reassessment',
    videos: [
      { title: 'Annual Review', duration: '8 min' },
      { title: 'Program Renewal & Next-Level Stewardship', duration: '5 min' },
    ],
    worksheets: ['Annual 7 F’s Reassessment', 'Updated 5-Year Roadmap'],
    actionPlan: 'Renew or Closeout + Next 90-Day Plan',
    zoomSessions: ['23. Annual Readiness Review (60 min)', '24. Next 90-Day Activation (60 min)'],
    prompts: [
      'Looking back over 12 months, what is your proudest financial and legacy transformation?',
      'What is your primary 90-day priority for the upcoming year?',
    ],
    pedagogicalGuide: {
      framing:
        'Congratulations on completing the 12-month Operational Financial Readiness journey. You will compare your Month-12 score against your Baseline, update your 5-Year Roadmap, and activate your next 90-day cycle.',
      lessons: [
        {
          title: 'From Blueprint to Embodied Legacy',
          body: 'Comparing your Baseline vs. Year-End 7 F’s Radar makes your transformation visible. Review it monthly, refine it quarterly, and pass the system on to your family.',
        },
      ],
    },
  },
];

export const SAMPLE_PARTICIPANT_STATE = {
  participantName: 'Sgt. Marcus Campbell',
  institution: 'Guyana Disciplined Services — Cohort A',
  legacyBrand: 'The Campbell Dynasty',
  ratings: {
    faith: 4,
    fitness: 3,
    family: 4,
    finance: 2,
    fun: 3,
    future: 4,
    friends: 3,
  },
  livingMode: 'default', // 'design' | 'default'
  habit7Days: 'Track every dollar spent for 7 days and set up an automatic GYD $15,000 weekly emergency transfer.',
  habitWhen: 'Every evening at 20:00 after shift',
  priorities: ['Finance', 'Fitness', 'Friends', 'Family', 'Fun + Fulfillment', 'Faith', 'Future (Legacy)'],
  currentAge: 34,
  aspirationalLifespan: 82,
  legacyProject: 'Establish a debt-free family emergency fund and document our household stewardship system.',
  firstStepThisWeek: 'Review bank statements from the last 30 days with my spouse on Saturday morning.',
  fiveYearGoals: [
    'Build a 6-month emergency reserve (GYD $1.8M) and eliminate all high-interest consumer debt.',
    'Acquire one income-producing real estate or agribusiness asset generating GYD $120,000/month.',
    'Complete Will & Estate documentation and pass on the Campbell Legacy Playbook.',
  ],
  ninetyDayGoals: [
    {
      priority: 'Finance',
      goal: 'Save GYD $180,000 in dedicated emergency fund within 90 days.',
      habit: 'Auto-transfer GYD $15,000 every Friday.',
    },
    {
      priority: 'Fitness',
      goal: 'Complete 36 structured workouts + 2L daily hydration.',
      habit: '30-min morning mobility & cardio Mon/Wed/Fri.',
    },
    {
      priority: 'Friends',
      goal: 'Join 1 peer accountability group focused on wealth building.',
      habit: 'Bi-weekly check-in with Destiny Lifters partner.',
    },
  ],
  legacyStatement:
    'I am building a legacy that models discipline, faith, and generational wealth-building so that my children never have to start from zero.',
  fireData: {
    monthlyExpenses: 240000,
    targetFireYear: 2031,
    vehicles: ['Real Estate', 'Investments', 'Business'],
    firstVehicle: 'Rental duplex / land acquisition + Treasury/credit union compounding',
  },
  completedModules: [1, 2],
  weeklyCheckins: [
    {
      week: 'Week 4 · Month 3',
      progress: 'Saved GYD $45,000 so far; completed 3/3 workouts this week.',
      barrier: 'Unexpected vehicle repair cost mid-week.',
      nextStep: 'Adjust discretionary dining budget to stay on track for monthly savings target.',
      supportNeeded: 'Need guidance on separating emergency fund from daily bank card.',
    },
  ],
  worksheetNotes: {
    3: 'Committed to 30-min morning walk + 2.5L water daily. Scheduling family health history call with mother this Sunday.',
  },
  promptAnswers: {
    '3-0': '30 minutes of brisk morning cardio + mobility 4x/week before shift.',
    '3-1': '10 minutes of morning prayer & stillness before checking my phone.',
    '3-2': 'Monitor blood pressure & reduce refined sugar; annual check-up scheduled.',
  },
  intentions: {
    3: {
      action: 'Establish a consistent 4x/week morning fitness & hydration routine',
      measure: '16 workouts + 2.5L water logged this month',
      deadline: 'End of Month 3',
    },
  },
  moduleChecklists: {
    3: { 0: true, 1: true, 2: false, 3: false, 4: false },
  },
  moduleEvaluations: {},
  moduleReadiness: { 3: 4 },
};

export const EMPTY_PARTICIPANT_STATE = {
  participantName: 'New Enrollee',
  institution: 'Institutional Cohort',
  legacyBrand: '',
  ratings: {
    faith: 3,
    fitness: 3,
    family: 3,
    finance: 3,
    fun: 3,
    future: 3,
    friends: 3,
  },
  livingMode: 'default',
  habit7Days: '',
  habitWhen: '',
  priorities: ['Finance', 'Family', 'Fitness', 'Faith', 'Future (Legacy)', 'Fun + Fulfillment', 'Friends'],
  currentAge: 30,
  aspirationalLifespan: 80,
  legacyProject: '',
  firstStepThisWeek: '',
  fiveYearGoals: ['', '', ''],
  ninetyDayGoals: [
    { priority: 'Finance', goal: '', habit: '' },
    { priority: 'Fitness', goal: '', habit: '' },
    { priority: 'Family', goal: '', habit: '' },
  ],
  legacyStatement: '',
  fireData: {
    monthlyExpenses: 180000,
    targetFireYear: 2031,
    vehicles: [],
    firstVehicle: '',
  },
  completedModules: [],
  weeklyCheckins: [],
  worksheetNotes: {},
  promptAnswers: {},
  intentions: {},
  moduleChecklists: {},
  moduleEvaluations: {},
  moduleReadiness: {},
};

export const LEADERSHIP_COHORT_DATA = {
  institutionName: 'Guyana Disciplined Services — Institutional Pilot',
  enrolledRanks: 540,
  initialBaselineRanks: 120,
  activeParticipationRate: 84,
  weeklyCheckinRate: 76,
  currentQuarter: 'Q2 (Month 6)',
  baselineScoreAvg: 21.4,
  currentScoreAvg: 26.8,
  quarterlyTrend: [
    { label: 'Baseline (Equip)', score: 21.4, participation: 100 },
    { label: 'Q1 (Month 3)', score: 23.9, participation: 88 },
    { label: 'Q2 (Month 6)', score: 26.8, participation: 84 },
    { label: 'Q3 Target', score: 28.5, participation: 85 },
  ],
  pillarAverages: [
    { name: 'Faith', baseline: 3.8, current: 4.2 },
    { name: 'Fitness', baseline: 3.0, current: 3.7 },
    { name: 'Family', baseline: 3.4, current: 4.0 },
    { name: 'Finance', baseline: 2.1, current: 3.3 },
    { name: 'Fun', baseline: 2.8, current: 3.5 },
    { name: 'Future', baseline: 2.9, current: 3.9 },
    { name: 'Friends', baseline: 3.4, current: 4.2 },
  ],
  stressDrivers: [
    { label: 'Covering unexpected emergencies without borrowing', pct: 68 },
    { label: 'High-interest consumer debt & salary deductions', pct: 54 },
    { label: 'Lack of documented retirement / post-service asset plan', pct: 49 },
    { label: 'Household money alignment & extended family requests', pct: 41 },
  ],
  rankComparison: [
    { group: 'Junior Ranks (n=310)', avgScore: 25.4, trend: '+5.8 pts', status: 'Improving' },
    { group: 'NCOs / Supervisors (n=165)', avgScore: 27.9, trend: '+5.1 pts', status: 'On Track' },
    { group: 'Senior Officers (n=65)', avgScore: 29.8, trend: '+4.2 pts', status: 'Strong' },
    { group: 'Specialised Units (<15 ranks)', avgScore: null, trend: 'Suppressed', status: 'Combined for Privacy' },
  ],
  actionTracker: [
    {
      id: 1,
      finding: '68% of ranks report stress around unexpected emergency expenses.',
      action: 'Coordinate payroll-linked emergency savings clinic with local credit union.',
      owner: 'Welfare & HR Coordinator',
      deadline: '2026-12-30',
      status: 'In Progress',
    },
    {
      id: 2,
      finding: 'Shift deployments cause missed Friday live Zoom sessions.',
      action: 'Enable mobile asynchronous replay + 48h flexible check-in window.',
      owner: 'Outliers Zone Delivery Lead',
      deadline: '2026-12-15',
      status: 'Completed',
    },
    {
      id: 3,
      finding: '49% lack formal post-service retirement & estate documentation.',
      action: 'Schedule Q3 Guest Expert clinic on Will, Estate & Asset Vehicles.',
      owner: 'Institutional Liaison Officer',
      deadline: '2027-01-20',
      status: 'Planned',
    },
  ],
  renewalTimeline: [
    { window: '90 Days Before Expiry', action: 'Send reminder; review results, unresolved needs, and next-year scope.', state: 'Upcoming' },
    { window: '60 Days Before Expiry', action: 'Send reminder; schedule and hold the renewal call within final 30 days.', state: 'Scheduled' },
    { window: '30 Days Before Expiry', action: 'Send final reminder; confirm outstanding decisions and continuity arrangements.', state: 'Pending' },
    { window: 'By Expiry', action: 'Confirm renewal terms or closure. Complete annual review and roadmap update.', state: 'Pending' },
  ],
};
