import type {
  AppreciationStory,
  FacultyMember,
  OfficialResultVideo,
  Playlist,
  RankerResult,
} from '../types/gate';

export const GATE_PLAYLISTS: Playlist[] = [
  {
    id: 'cs-data-structures',
    youtubePlaylistId: 'PLvTTv60o7qj9X0g1t7m7sK1K4K7V6x1kP',
    branch: 'CS',
    subject: 'Data Structures & Programming',
    title: 'Data Structures & C Programming | GATE One Shot & Crash Series',
    tagline: 'Arrays, Linked Lists, Stacks, Queues, Trees & Hashing with GATE PYQ drills.',
    channelName: 'GATE Wallah CSE & DA',
    instructor: 'Pankaj Sharma Sir',
    totalHours: '18.5 hrs',
    level: 'One Shot',
    videos: [
      {
        id: 'ds-01',
        youtubeVideoId: 'ffWpBfkPArM',
        title: 'Data Structures & Programming 01 : Array | GATE 2026 One Shot Series',
        duration: '2:14:30',
        instructor: 'Pankaj Sharma Sir',
        views: '142K views',
        publishedAt: '2026-01-12',
        description: `Complete Array fundamentals for GATE CS & IT from memory addressing to multi-dimensional row/column-major formulas.
00:00 Introduction & GATE Weightage Analysis
14:20 1D Array Memory Representation & Pointer Arithmetic
42:10 Row-Major vs Column-Major Address Calculation
01:18:45 Sparse Matrices & Upper/Lower Triangular Mapping
01:49:00 Previous Year GATE Questions (2015–2025)`,
      },
      {
        id: 'ds-02',
        youtubeVideoId: '4_xdaIsY2nk',
        title: 'Data Structure 03 : Stack and Queue | GATE Crash Course',
        duration: '1:58:15',
        instructor: 'Pankaj Sharma Sir',
        views: '98K views',
        publishedAt: '2026-01-18',
        description: `Master Stack & Queue operations, infix-to-postfix conversion, and circular queue edge cases.
00:00 Stack ADT & Call Stack Recursion Trace
26:40 Infix, Prefix & Postfix Evaluation Rules
58:15 Circular Queue Full/Empty Conditions
01:28:10 Priority Queues & Deque Implementations
01:44:00 High-Yield GATE PYQ Marathon`,
      },
      {
        id: 'ds-03',
        youtubeVideoId: '3_bPdv1b6fU',
        title: 'Data Structures & Programming 08 : Hashing | GATE CSE',
        duration: '1:46:50',
        instructor: 'Pankaj Sharma Sir',
        views: '84K views',
        publishedAt: '2026-01-25',
        description: `Deep dive into collision resolution, load factor probability, and open addressing for GATE.
00:00 Hash Functions & Uniform Hashing Assumption
22:15 Separate Chaining Expected Probe Analysis
49:30 Linear Probing, Quadratic Probing & Double Hashing
01:19:40 Expected Unsuccessful vs Successful Search
01:32:10 GATE PYQ Problem Solving`,
      },
    ],
  },
  {
    id: 'ec-digital-electronics',
    youtubePlaylistId: 'PLvTTv60o7qj8DigitalElectronicsGATE',
    branch: 'EC',
    subject: 'Digital Electronics',
    title: 'Digital Electronics | ECE, EE, CSE & IN Complete Crash Course',
    tagline: 'Boolean algebra, K-Maps, combinational circuits, flip-flops, counters & FSMs.',
    channelName: 'GATE Wallah ECE, EE, IN',
    instructor: 'Chandan Jha Sir',
    totalHours: '22.0 hrs',
    level: 'Crash Course',
    videos: [
      {
        id: 'de-01',
        youtubeVideoId: 'FgVdnXotCkI',
        title: 'Digital Electronics 01 : Logic Gates & Boolean Minimization | GATE Free Crash Course',
        duration: '2:05:40',
        instructor: 'Chandan Jha Sir',
        views: '215K views',
        publishedAt: '2026-01-08',
        description: `Foundational lecture covering universal gates, propagation delay, and Boolean theorems.
00:00 Syllabus Breakdown for EC, EE & CS
18:30 Universal Gates (NAND / NOR) Realization
48:15 De Morgan Laws & Consensus Theorem
01:20:00 K-Map Minimization with Don't Care Conditions
01:46:30 GATE Numericals on Gate Count Optimization`,
      },
      {
        id: 'de-02',
        youtubeVideoId: 'q254qcd6QU8',
        title: 'Digital Electronics 07 : Sequential Circuits & Flip-Flops | GATE Series',
        duration: '2:18:20',
        instructor: 'Chandan Jha Sir',
        views: '134K views',
        publishedAt: '2026-01-16',
        description: `Latches, edge-triggered flip-flops, excitation tables, and race-around condition.
00:00 Combinational vs Sequential Feedback Loops
25:10 SR, JK, D & T Flip-Flop Characteristic Equations
59:45 Race-Around Condition & Master-Slave JK
01:34:20 Setup Time, Hold Time & Max Clock Frequency
01:58:00 GATE EC & EE PYQ Solutions`,
      },
    ],
  },
  {
    id: 'cs-operating-systems',
    youtubePlaylistId: 'PLvTTv60o7qj9OperatingSystemGATE',
    branch: 'CS',
    subject: 'Operating Systems',
    title: 'Operating Systems | Process, Deadlocks & Virtual Memory Playlist',
    tagline: 'CPU scheduling, semaphores, paging, page replacement & disk scheduling.',
    channelName: 'GATE Wallah CSE & DA',
    instructor: 'Vishvadeep Gothi Sir',
    totalHours: '24.5 hrs',
    level: 'Foundation',
    videos: [
      {
        id: 'os-01',
        youtubeVideoId: '_yYxoqsEGo0',
        title: 'Operating System 01 : Basics & Process Management | GATE Crash Course',
        duration: '2:11:10',
        instructor: 'Vishvadeep Gothi Sir',
        views: '189K views',
        publishedAt: '2026-01-10',
        description: `Understand OS architecture, system calls, fork() trees, and 7-state process transitions.
00:00 Kernel Mode vs User Mode & System Calls
24:50 Process Control Block (PCB) & Context Switch
52:30 Process State Transition Diagram
01:21:00 fork() System Call Tree Problems
01:51:20 GATE PYQ Verification`,
      },
      {
        id: 'os-02',
        youtubeVideoId: '_kiGQzPsTlc',
        title: 'Operating System 02 : CPU Scheduling Algorithms | GATE CS & IT',
        duration: '1:54:05',
        instructor: 'Vishvadeep Gothi Sir',
        views: '126K views',
        publishedAt: '2026-01-14',
        description: `FCFS, SJF, SRTF, Round Robin & Multilevel Feedback Queue with Gantt chart shortcuts.
00:00 Turnaround Time, Waiting Time & Response Time
21:40 FCFS & Convoy Effect Analysis
46:15 SJF & Preemptive SRTF Optimal Proofs
01:16:30 Round Robin Context Switch Overhead
01:38:00 GATE Numerical Drill`,
      },
    ],
  },
  {
    id: 'ee-network-theory',
    youtubePlaylistId: 'PLvTTv60o7qj8NetworkTheoryGATE',
    branch: 'EE',
    subject: 'Network Theory',
    title: 'Network Theory | KVL, Thevenin, Transients & Two-Port Networks',
    tagline: 'High-scoring core subject for EE, EC & IN with zero-error nodal techniques.',
    channelName: 'GATE Wallah ECE, EE, IN',
    instructor: 'Ankit Goyal Sir',
    totalHours: '26.0 hrs',
    level: 'Foundation',
    videos: [
      {
        id: 'nt-01',
        youtubeVideoId: 'BqkWXlpNFRQ',
        title: 'Network Theory 01 : Nodal, Mesh & Source Transformation | GATE EE/EC',
        duration: '2:02:15',
        instructor: 'Ankit Goyal Sir',
        views: '164K views',
        publishedAt: '2026-01-06',
        description: `Build rock-solid circuit intuition for dependent sources and supernodes.
00:00 Independent vs Dependent Sources
28:10 Supermesh & Supernode Shortcuts
01:02:40 Thevenin & Norton Equivalent with Dependent Sources
01:36:15 Maximum Power Transfer Theorem (AC & DC)`,
      },
      {
        id: 'nt-02',
        youtubeVideoId: 'MFL0mRkLwDc',
        title: 'Network Theory 02 : First & Second Order Transients | GATE EE/EC',
        duration: '2:09:40',
        instructor: 'Ankit Goyal Sir',
        views: '119K views',
        publishedAt: '2026-01-11',
        description: `Initial & final value theorems, Laplace domain circuits, and RLC damping.
00:00 Capacitor & Inductor Switching Continuity
31:20 Time Constant Extraction for Complex Networks
01:08:50 Overdamped, Critically Damped & Underdamped RLC
01:42:00 GATE EE/EC PYQ Walkthrough`,
      },
    ],
  },
  {
    id: 'me-thermodynamics',
    youtubePlaylistId: 'PLvTTv60o7qj7ThermodynamicsME',
    branch: 'ME',
    subject: 'Engineering Thermodynamics',
    title: 'Thermodynamics | Laws, Entropy, Availability & Power Cycles',
    tagline: 'Concept-first Mechanical & XE playlist with pure numerical clarity.',
    channelName: 'GATE Wallah ME, CE, XE',
    instructor: 'Negi Sir',
    totalHours: '21.5 hrs',
    level: 'PYQ Series',
    videos: [
      {
        id: 'me-01',
        youtubeVideoId: 'a3YDvmKbGrA',
        title: 'Thermodynamics 01 : Zeroth, First Law & SFEE | GATE ME/XE',
        duration: '2:16:00',
        instructor: 'Negi Sir',
        views: '112K views',
        publishedAt: '2026-01-09',
        description: `Control mass vs control volume, path functions, and Steady Flow Energy Equation.
00:00 Thermodynamic Equilibrium & Zeroth Law
29:15 Work & Heat as Path Functions
58:40 First Law for Closed Systems & Polytropic Processes
01:31:20 SFEE for Nozzles, Turbines & Compressors`,
      },
    ],
  },
  {
    id: 'da-linear-algebra',
    youtubePlaylistId: 'PLvTTv60o7qj9DataScienceGATE',
    branch: 'DA',
    subject: 'Linear Algebra & Probability',
    title: 'GATE DA Mathematics | Eigenvalues, SVD & Probability Distributions',
    tagline: 'Tailored for GATE Data Science & AI + Engineering Mathematics.',
    channelName: 'GATE Wallah CSE & DA',
    instructor: 'Puneet Sir',
    totalHours: '19.0 hrs',
    level: 'One Shot',
    videos: [
      {
        id: 'da-01',
        youtubeVideoId: 'ffWpBfkPArM',
        title: 'GATE DA Math 01 : Vector Spaces, Rank & Eigenvalues | One Shot',
        duration: '2:08:45',
        instructor: 'Puneet Sir',
        views: '95K views',
        publishedAt: '2026-01-19',
        description: `Linear independence, null space, rank-nullity theorem, and diagonalization.
00:00 Subspaces, Basis & Dimension
34:10 Rank-Nullity & System Consistency
01:09:20 Eigenvalues, Eigenvectors & Cayley-Hamilton
01:41:00 Singular Value Decomposition (SVD) Intuition`,
      },
    ],
  },
];

export const GATE_RESULTS: RankerResult[] = [
  {
    id: 'res-1',
    name: 'Aarav Kulkarni',
    air: 1,
    branch: 'CS',
    year: '2026',
    score: 982,
    marks: '89.67 / 100',
    college: 'IISc Bengaluru Admit',
    batchOrPlaylist: 'Parakram + GATE Wallah YT One-Shots',
    quote: 'The OS and Data Structures playlists on GATE Wallah YouTube gave me crystal-clear conceptual depth during revision.',
  },
  {
    id: 'res-2',
    name: 'Riya Deshmukh',
    air: 4,
    branch: 'EC',
    year: '2026',
    score: 948,
    marks: '84.33 / 100',
    college: 'IIT Bombay M.Tech',
    batchOrPlaylist: 'Digital Electronics & Network YT Series',
    quote: 'Chandan Sir’s sequential circuits lectures turned my weakest topic into a guaranteed full-score section.',
  },
  {
    id: 'res-3',
    name: 'Siddharth Verma',
    air: 7,
    branch: 'EE',
    year: '2026',
    score: 931,
    marks: '82.00 / 100',
    college: 'IOCL / IIT Delhi',
    batchOrPlaylist: 'GATE Wallah EE Crash Course',
    quote: 'Every timestamped chapter in the YT descriptions made last-30-day revision surgical and stress-free.',
  },
  {
    id: 'res-4',
    name: 'Neha Nair',
    air: 11,
    branch: 'DA',
    year: '2026',
    score: 912,
    marks: '79.67 / 100',
    college: 'IISc CDS Admit',
    batchOrPlaylist: 'GATE Wallah CSE & DA YT',
    quote: 'Linear Algebra and Probability one-shots saved me months of scattered textbook hunting.',
  },
  {
    id: 'res-5',
    name: 'Pranav Joshi',
    air: 14,
    branch: 'ME',
    year: '2025',
    score: 904,
    marks: '81.33 / 100',
    college: 'IIT Madras / PSU',
    batchOrPlaylist: 'GATE Wallah ME PYQ Series',
    quote: 'Negi Sir’s Thermodynamics playlist alone covered every tricky SFEE and entropy trap.',
  },
  {
    id: 'res-6',
    name: 'Karan Malhotra',
    air: 19,
    branch: 'CS',
    year: '2025',
    score: 889,
    marks: '77.00 / 100',
    college: 'IIT Kanpur CSE',
    batchOrPlaylist: 'GATE Wallah Free YT + Test Series',
    quote: 'From tier-3 college to IIT Kanpur — I started completely on GATE Wallah’s free YouTube playlists.',
  },
];

export const APPRECIATION_STORIES: AppreciationStory[] = [
  {
    id: 'app-1',
    studentName: 'Vaibhav Mandhyan',
    credential: 'AIR 49 · GATE EE · NIT Silchar',
    branch: 'EE',
    playlistUsed: 'Shreshth Batch & Rankers Club Test Series',
    highlight: 'Cracked GATE in 5–6 Months (4th Year)',
    message:
      'Started with PW from JEE Prayas Batch and carried that trust into Shreshth Batch & Rankers Club Test Series. Despite financial challenges and a ₹4 lakh education loan, cracked AIR 49 in 5–6 months.',
  },
  {
    id: 'app-2',
    studentName: 'Manoj Kumar & Tilak Devi Prasanth',
    credential: 'AIR 43 & AIR 54 · GATE CS · RGUKT (3rd Year)',
    branch: 'CS',
    playlistUsed: 'Shreshth 2026 Batch',
    highlight: 'Hostel Roommates → Consecutive Top-55 AIRs',
    message:
      'Preparing together as hostel roommates in 3rd year B.Tech with Shreshth Batch, both cracked top-55 All India Ranks in GATE CS—coming from families of an electrician and a tailor.',
  },
  {
    id: 'app-3',
    studentName: 'Rajat Pareek',
    credential: 'AIR 4 (XE) & AIR 107 (ME) · IIT Roorkee',
    branch: 'ME',
    playlistUsed: 'Super 1500, AIMT, Real Test & Rankers Club',
    highlight: '15/15 in Aptitude · AIR 1 in AIMT & Real Test',
    message:
      'Scored AIR 1 in AIMT 01 and Real Test before securing AIR 4 in GATE XE and AIR 107 in Mechanical, with full 15/15 in Aptitude and 10/10 in Industrial Engineering.',
  },
  {
    id: 'app-4',
    studentName: 'Sannala Mithil Reddy',
    credential: 'AIR 46 · GATE ECE · IIITDM Kanchipuram',
    branch: 'EC',
    playlistUsed: 'Parakram Batch English & PW YT Podcasts',
    highlight: '1st Attempt in 3rd Year · Inspired by PW Podcast',
    message:
      'Manifested a top-50 rank in his very first attempt in 3rd year after watching Pankaj Shukla Sir & Siddharth Sir’s YouTube podcast with AIR 13, aiming for M.Tech in VLSI.',
  },
  {
    id: 'app-5',
    studentName: 'Rishab Jha',
    credential: 'AIR 43 · GATE ME · MGM Mumbai',
    branch: 'ME',
    playlistUsed: 'Parakram, Super 1500 & PW Test Series',
    highlight: 'Rank 2,446 → AIR 43 Comeback',
    message:
      'While teaching classes to support himself, bounced back from Rank 2,446 and multiple exam setbacks to secure AIR 43 in GATE Mechanical with Parakram, Super 1500, and PW Test Series.',
  },
  {
    id: 'app-6',
    studentName: 'Anant Narayan Upadhyay',
    credential: 'AIR 26 · GATE EE · NIT Agartala (3rd Year)',
    branch: 'EE',
    playlistUsed: 'Shreshth Batch & Alakh Sir’s Videos',
    highlight: 'Started in 1st Year → Top-30 AIR in 3rd Year',
    message:
      'Son of a farmer from Varanasi who started learning from Alakh Sir’s videos early on and began GATE preparation in 1st year with Shreshth Batch to clinch AIR 26 in 3rd year.',
  },
  {
    id: 'app-7',
    studentName: 'Nikhil Chillar',
    credential: 'AIR 70 · GATE CS · Sonipat',
    branch: 'CS',
    playlistUsed: 'Shreshth Batch · Mentorship & IGP',
    highlight: '5 Months Prep → AIR 70',
    message:
      'Son of a taxi driver who prepared intensively in just 5 months with Shreshth Batch, praising both PW’s Mentorship and Interview Guidance Programme (IGP).',
  },
  {
    id: 'app-8',
    studentName: 'Prasad Naik',
    credential: 'AIR 2 · GATE PI · VIT Chennai',
    branch: 'ME',
    playlistUsed: 'Parakram 2026 PI Batch',
    highlight: 'AIR 2 in Very 1st Attempt (5–6 Months)',
    message:
      'Cracked All India Rank 2 in Production & Industrial Engineering in his very first attempt with just 5–6 months of focused preparation in the Parakram Batch.',
  },
  {
    id: 'app-9',
    studentName: 'Aayush Narway',
    credential: 'AIR 16 (ME) & AIR 17 (XE) · IIT Dhanbad',
    branch: 'ME',
    playlistUsed: 'Parakram 2026 English Batch',
    highlight: 'Left Corporate Job → Dual Top-20 AIRs',
    message:
      'Left his campus-placed job in Noida to prepare full-time with Parakram 2026 English, crediting Vinay Sir and Ramanand Sir on his path toward M.Tech in Data Science at IISc Bengaluru.',
  },
  {
    id: 'app-10',
    studentName: 'Mahendra Singh Shekhawat',
    credential: 'AIR 63 · GATE DA · Jaipur (3rd Year)',
    branch: 'DA',
    playlistUsed: 'Shreshth DA 2026 & Rankers Club',
    highlight: '1st Attempt in 3rd Year · GATE DA',
    message:
      'Secured AIR 63 in GATE Data Science & AI in his first attempt during 3rd year of engineering with Shreshth DA 2026 Batch and Rankers Club.',
  },
];

export const OFFICIAL_RESULT_VIDEOS: OfficialResultVideo[] = [
  {
    id: 'vid-res-1',
    youtubeVideoId: 'HemAKIaQABE',
    title: 'GATE 2026 Result Celebration With GATE WALLAH',
    branch: 'ALL',
    year: '2026',
    category: 'Celebration',
    channelName: 'GATE Wallah',
    description:
      'Official GATE 2026 result celebration featuring live ranker reactions, faculty moments, and All India Rankers from Physics Wallah.',
  },
  {
    id: 'vid-res-2',
    youtubeVideoId: 'kxTVEcUevYI',
    title: 'GATE 2026 Result Felicitation Ceremony | Engineers Ka Mahotsav',
    branch: 'ALL',
    year: '2026',
    category: 'Celebration',
    channelName: 'GATE Wallah',
    description:
      'Grand felicitation ceremony honoring GATE 2026 All India Rankers and top achievers across CS, EC, EE, ME & DA.',
  },
  {
    id: 'vid-res-3',
    youtubeVideoId: 'uL4girSQ-fU',
    title: 'GATE 2026 AIR 18 CSE | Sachin Chaudhary | Cracked GATE 2026 With Job',
    branch: 'CS',
    year: '2026',
    category: 'Topper Story',
    channelName: 'GATE Wallah CSE & DA',
    description:
      'Sachin Chaudhary (AIR 18, GATE CSE 2026) breaks down how he balanced a full-time job with GATE Wallah preparation.',
  },
  {
    id: 'vid-res-4',
    youtubeVideoId: 'Y2L3ZIpmNNA',
    title: 'GATE 2026 AIR 43 & AIR 54 CSE | 3rd Year B.Tech Strategy & Tips',
    branch: 'CS',
    year: '2026',
    category: 'Topper Story',
    channelName: 'GATE Wallah CSE & DA',
    description:
      'Musanalli Bugude Manoj Kumar (AIR 43) & Akaasapu Tilak Devi Prasanth (AIR 54) share how they cracked GATE CSE in 3rd year.',
  },
  {
    id: 'vid-res-5',
    youtubeVideoId: 'Gb1ntZOR7Z4',
    title: 'GATE 2025 Result | Sawarnva Biswas AIR 01 | ECE | Parakram Batch',
    branch: 'EC',
    year: '2025',
    category: 'AIR 1 Interview',
    channelName: 'GATE Wallah ECE, EE, IN',
    description:
      'Official AIR 1 ECE topper interview with Sawarnva Biswas covering subject sequence, revision, and test-series strategy.',
  },
  {
    id: 'vid-res-6',
    youtubeVideoId: 'HBcAIJbNImc',
    title: 'GATE 2025 Topper Kailash Goyal | AIR 1 (IN) & AIR 2 (EE) Success Story',
    branch: 'EE',
    year: '2025',
    category: 'AIR 1 Interview',
    channelName: 'GATE Wallah ECE, EE, IN',
    description:
      'Kailash Goyal shares his journey to securing AIR 1 in Instrumentation and AIR 2 in Electrical Engineering with GATE Wallah.',
  },
  {
    id: 'vid-res-7',
    youtubeVideoId: 'RZNlAoA_Auw',
    title: 'GATE 2026 AIR 51 ME | Rachit Katewa | Cracked GATE With Job',
    branch: 'ME',
    year: '2026',
    category: 'Topper Story',
    channelName: 'GATE Wallah ME, CE, XE',
    description:
      'Rachit Katewa (AIR 51, GATE Mechanical 2026) discusses time management, PYQs, and revision alongside a full-time job.',
  },
  {
    id: 'vid-res-8',
    youtubeVideoId: 'SvkAN3TMG-Q',
    title: 'GATE 2025 Result | Chirag Agrawal AIR 33 | CSE | Shreshth Batch',
    branch: 'CS',
    year: '2025',
    category: 'Topper Story',
    channelName: 'GATE Wallah CSE & DA',
    description:
      'Chirag Agrawal (AIR 33, CSE) shares his study plan, short notes, and mock test analysis with GATE Wallah.',
  },
  {
    id: 'vid-res-9',
    youtubeVideoId: '_epAvbd8hFw',
    title: 'GATE AIR 1 Celebration with GATE Wallah | GATE 2025 Rankers',
    branch: 'ALL',
    year: '2025',
    category: 'Celebration',
    channelName: 'GATE Wallah',
    description:
      'Official GATE 2025 AIR 1 celebration and candid conversations with Physics Wallah GATE Wallah rankers.',
  },
  {
    id: 'vid-res-10',
    youtubeVideoId: '3ksD6I45P0g',
    title: 'GATE 2025 Result | Toppers Award Ceremony | GATE Wallah',
    branch: 'ALL',
    year: '2025',
    category: 'Celebration',
    channelName: 'GATE Wallah',
    description:
      'Highlights from the official GATE Wallah Toppers Award Ceremony honoring All India Rankers and mentors.',
  },
];

export const GATE_FACULTY: FacultyMember[] = [
  {
    id: 'fac-ankit',
    name: 'Ankit Sharma Sir',
    badge: 'EX. IES · 15+ YRS',
    photoUrl: '/assets/faculty/ankitSharmaSir.png',
    credentials: [
      'Ex. IES Officer',
      '15+ years of teaching experience',
      'Author of 10+ guide books for GATE & ESE',
      'Mentored top 10 rankers of GATE & ESE every year consistently',
    ],
  },
  {
    id: 'fac-apuroop',
    name: 'Apuroop Telidevara Sir',
    badge: 'IIT KGP · AIR 320',
    photoUrl: '/assets/faculty/apuroopSir.png',
    credentials: [
      'M.Tech in Mechanical Systems Design, IIT Kharagpur',
      'AIR 320 in GATE Mechanical',
      '8+ Years Teaching Experience for GATE & ESE',
      'Mentored over 50k GATE & ESE aspirants',
      '2+ Years Research & Analysis in Automobile',
    ],
  },
  {
    id: 'fac-pankaj',
    name: 'Pankaj Shukla Sir',
    badge: 'NIT HAMIRPUR · 13+ YRS',
    photoUrl: '/assets/faculty/pankajShuklaSir.png',
    credentials: [
      'M.Tech NIT Hamirpur',
      'Research paper in IEEE',
      '13+ years of experience in GATE',
      'Mentored 3 lakh plus students',
      'Authored Amazon top selling PYQ book',
    ],
  },
  {
    id: 'fac-tejay',
    name: 'Dr. Tejay Lanjewar Sir',
    badge: 'M.TECH, PHD · 8+ YRS',
    photoUrl: '/assets/faculty/tejaysir.png',
    credentials: [
      'M.Tech, PhD',
      '8+ years experience',
    ],
  },
  {
    id: 'fac-vishvadeep',
    name: 'Vishvadeep Gothi Sir',
    badge: 'IISC · AIR 19 · 17+ YRS',
    photoUrl: '/assets/faculty/gothisir.png',
    credentials: [
      'GATE AIR-19, 119, 440, 682',
      'Masters IISc Bangalore',
      'M.Tech BITS Pilani',
      '17+ Years Teaching Experience',
    ],
  },
];
