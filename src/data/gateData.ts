import type {
  AppreciationStory,
  FacultyMember,
  OfficialResultVideo,
  Playlist,
  RankerResult,
} from '../types/gate';

export const GATE_PLAYLISTS: Playlist[] = [
  {
    id: 'cs-toc-100-days',
    youtubePlaylistId: 'PLvTTv60o7qj9X0g1t7m7sK1K4K7V6x1kP',
    branch: 'CS',
    subject: 'Theory of Computation',
    title: 'Theory of Computation | GATE 2027 100 Days 100 Marks Series',
    tagline: 'Finite Automata, Regular Expressions & Formal Grammars for GATE 2027 CS & DA.',
    channelName: 'GATE Wallah CSE & DA',
    instructor: 'Venkat Rao Mediboyina Sir',
    totalHours: '4.0 hrs',
    level: 'Crash Course',
    videos: [
      {
        id: 'toc-01',
        youtubeVideoId: '8VubEvkigos',
        title: 'TOC 01 : Finite Automata | GATE 2027 CS & DA | GATE 2027 100 Days 100 Marks Series',
        duration: '1:18:07',
        instructor: 'Venkat Rao Mediboyina Sir',
        views: '3.4K views',
        publishedAt: '2026-12-08',
        description: `Session By Venkat Rao Mediboyina Sir
Start your GATE 2027 preparation with Finite Automata from Theory of Computation (TOC) for GATE Computer Science and Data Science (CS & DA).
00:00 Introduction to Finite Automata & GATE Weightage
18:30 Deterministic Finite Automata (DFA) Design
42:15 Non-Deterministic Finite Automata (NFA) & Equivalence
01:02:00 GATE PYQ Problem Solving`,
      },
    ],
  },
  {
    id: 'ec-digital-electronics',
    youtubePlaylistId: 'PLvTTv60o7qj8DigitalElectronicsGATE',
    branch: 'EC',
    subject: 'Digital Electronics',
    title: 'Digital Electronics | GATE 2027 ECE, EE & IN Preparation',
    tagline: 'Combinational circuits, adders, K-Maps & logic minimization for GATE 2027.',
    channelName: 'GATE Wallah ECE, EE, IN',
    instructor: 'Chandan Gupta Sir',
    totalHours: '4.5 hrs',
    level: 'Foundation',
    videos: [
      {
        id: 'de-04',
        youtubeVideoId: 'rGH6SFnBCwA',
        title: 'Digital Electronics 04 : Half Adder & Full Adder | GATE 2027 ECE, EE, IN',
        duration: '1:22:39',
        instructor: 'Chandan Gupta Sir',
        views: '1.3K views',
        publishedAt: '2026-12-07',
        description: `Session By Chandan Gupta Sir
Detailed Digital Electronics lecture on Half Adder and Full Adder for GATE 2027 ECE, EE and IN aspirants.
00:00 Combinational Circuit Design Overview
21:10 Half Adder Truth Table & Logic Gates
46:30 Full Adder Using Half Adders & Carry Propagation
01:08:00 GATE Numericals on Adder Circuits`,
      },
      {
        id: 'de-05',
        youtubeVideoId: 'gmdtyZ-u-Fw',
        title: 'Digital Electronics 05 : K - MAP | GATE 2027 ECE, EE, IN',
        duration: '1:18:02',
        instructor: 'Chandan Gupta Sir',
        views: '892 views',
        publishedAt: '2026-12-07',
        description: `Session By Chandan Gupta Sir
Learn K-Map fundamentals, Boolean function simplification, minterms, maxterms, and grouping rules for GATE 2027.
00:00 Minterms, Maxterms & K-Map Structure
24:15 2-, 3-, and 4-Variable K-Map Grouping Rules
52:40 Don't Care Conditions & Minimal SOP/POS
01:06:00 GATE PYQ Simplification Drills`,
      },
    ],
  },
  {
    id: 'cs-operating-systems',
    youtubePlaylistId: 'PLvTTv60o7qj9OperatingSystemGATE',
    branch: 'CS',
    subject: 'Operating Systems',
    title: 'Operating Systems | GATE 2027 CS Preparation (English)',
    tagline: 'OS fundamentals, system architecture, processes & scheduling for GATE 2027.',
    channelName: 'GATE Wallah (English)',
    instructor: 'Vishwadeep Gothi Sir',
    totalHours: '3.5 hrs',
    level: 'Foundation',
    videos: [
      {
        id: 'os-01',
        youtubeVideoId: '_kiGQzPsTlc',
        title: 'Operating System 01 | Introduction Of OS | CS | GATE 2027 Preparation',
        duration: '1:03:05',
        instructor: 'Vishwadeep Gothi Sir',
        views: '21.6K views',
        publishedAt: '2026-06-23',
        description: `Session By Vishwadeep Gothi Sir
First lecture of the Operating System (OS) series for Computer Science (CS) students and GATE 2027 aspirants.
00:00 Definition & Objectives of Operating Systems
18:40 Functions of OS & Resource Management
39:15 Types of Operating Systems (Batch, Time-Sharing, Real-Time)
54:00 GATE CSE Weightage & Roadmap`,
      },
    ],
  },
  {
    id: 'ee-network-theory',
    youtubePlaylistId: 'PLvTTv60o7qj8NetworkTheoryGATE',
    branch: 'EE',
    subject: 'Network Theory & Control Systems',
    title: 'Network Theory & Control | GATE 2027 EE, ECE & IN Preparation',
    tagline: 'KVL, KCL, Ohm’s Law, power concepts & state-space analysis for GATE 2027.',
    channelName: 'GATE Wallah ECE, EE, IN',
    instructor: 'Pankaj Shukla Sir',
    totalHours: '4.5 hrs',
    level: 'Foundation',
    videos: [
      {
        id: 'nt-01',
        youtubeVideoId: 'BqkWXlpNFRQ',
        title: 'Network Theory 01: KVL, KCL, Ohm\'s Law & Concept of Power | EE, ECE, IN | GATE 2027',
        duration: '1:36:45',
        instructor: 'Pankaj Shukla Sir',
        views: '37.8K views',
        publishedAt: '2026-09-13',
        description: `Session By Pankaj Shukla Sir
Network Theory Lecture 01 covering KVL, KCL, Ohm's Law and electrical power for GATE 2027 EE, ECE and IN aspirants.
00:00 Voltage, Current, Resistance & Power Basics
26:15 Kirchhoff's Current Law (KCL) & Nodal Intuition
54:30 Kirchhoff's Voltage Law (KVL) & Loop Analysis
01:19:00 Power Balance & GATE Foundation Numericals`,
      },
      {
        id: 'csys-07',
        youtubeVideoId: 'D3WQzsJL1RU',
        title: 'Control Systems 07 : State Space Analysis | GATE 2027 ECE, EE, IN Preparation',
        duration: '1:07:41',
        instructor: 'Pankaj Singh Sir',
        views: '780 views',
        publishedAt: '2026-12-08',
        description: `Session By Pankaj Singh Sir
Control Systems lecture on State Space Analysis, state equations, controllability and observability for GATE 2027.
00:00 State Variables & State-Space Representation
22:30 Transfer Function to State-Space Conversion
45:10 State Transition Matrix, Controllability & Observability`,
      },
    ],
  },
  {
    id: 'me-engineering-mechanics',
    youtubePlaylistId: 'PLvTTv60o7qj7ThermodynamicsME',
    branch: 'ME',
    subject: 'Engineering Mechanics',
    title: 'Engineering Mechanics | GATE 2027 Mechanical & XE Preparation',
    tagline: 'Kinematics, rigid body motion & GATE-level numericals by Apuroop Telidevara Sir.',
    channelName: 'GATE Wallah ME, CE, XE',
    instructor: 'Apuroop Telidevara Sir',
    totalHours: '3.0 hrs',
    level: 'Foundation',
    videos: [
      {
        id: 'em-03',
        youtubeVideoId: 'vWKV2p8Zf3w',
        title: 'Engineering Mechanics 03 : Kinematics | GATE 2027 Mechanical Engineering & XE',
        duration: '1:16:30',
        instructor: 'Apuroop Telidevara Sir',
        views: '906 views',
        publishedAt: '2026-12-07',
        description: `Session By Apuroop Telidevara Sir
Kinematics for GATE 2027 Mechanical Engineering (ME) and Engineering Sciences (XE) aspirants.
00:00 Rectilinear & Curvilinear Motion Basics
24:10 Projectile Motion & Relative Velocity
49:30 Rigid Body Rotation & Instantaneous Center`,
      },
    ],
  },
  {
    id: 'da-engineering-mathematics',
    youtubePlaylistId: 'PLvTTv60o7qj9DataScienceGATE',
    branch: 'DA',
    subject: 'Engineering Mathematics',
    title: 'Engineering Mathematics | Probability & Combinatorics | GATE 2027',
    tagline: 'Permutation, combination & probability for GATE DA, CS & all branches.',
    channelName: 'GATE Wallah',
    instructor: 'Dr. Puneet Sharma Sir',
    totalHours: '5.5 hrs',
    level: 'Foundation',
    videos: [
      {
        id: 'emath-07',
        youtubeVideoId: '1UqywG4MQn0',
        title: 'Engineering Mathematics 07 | Permutation and combination | All Branches | GATE 2027',
        duration: '2:38:40',
        instructor: 'Dr. Puneet Sharma Sir',
        views: '7.6K views',
        publishedAt: '2026-12-08',
        description: `Session By Dr. Puneet Sharma Sir
Engineering Mathematics lecture on Permutation and Combination for GATE 2027 across CSE, ECE, EE, ME, CE, DA, IN and XE.
00:00 Fundamental Counting Principles
42:15 Permutations, Circular Arrangements & Repetitions
01:35:00 Combinations & Distribution Problems
02:12:00 GATE PYQ Practice`,
      },
      {
        id: 'emath-08',
        youtubeVideoId: 'JQIU7QPDSwo',
        title: 'Engineering Mathematics 08 | Probability | All Branch | GATE 2027 Preparation',
        duration: '2:35:27',
        instructor: 'Dr. Puneet Sharma Sir',
        views: '5.3K views',
        publishedAt: '2026-12-07',
        description: `Session By Dr. Puneet Sharma Sir
Comprehensive Probability lecture covering conditional probability, Bayes' theorem and probability distributions for GATE 2027.
00:00 Sample Space, Events & Axioms of Probability
48:20 Conditional Probability & Independence
01:32:00 Bayes' Theorem Applications
02:08:00 Probability Distributions & GATE Numericals`,
      },
    ],
  },
  {
    id: 'ce-fluid-mechanics',
    youtubePlaylistId: 'PLvTTv60o7qj8CivilFluidGATE',
    branch: 'CE',
    subject: 'Fluid Mechanics',
    title: 'Fluid Mechanics | GATE 2027 Civil Engineering Preparation',
    tagline: 'Fluid properties, dimensional analysis & similarity for GATE 2027 CE.',
    channelName: 'GATE Wallah - ME, CE, XE, CH, PI & ES',
    instructor: 'Mrigank Saurav Sir',
    totalHours: '2.4 hrs',
    level: 'Foundation',
    videos: [
      {
        id: 'ce-fm-01',
        youtubeVideoId: '7wIVymtUVHw',
        title: 'Fluid Mechanics 01 : Fluid Properties and Dimensional Analysis | Civil Engg. | GATE 2027 Preparation',
        duration: '1:29:30',
        instructor: 'Mrigank Saurav Sir',
        views: '4.2K views',
        publishedAt: '2026-10-31',
        description: `Session By Mrigank Saurav Sir
Fluid Properties and Dimensional Analysis for GATE 2027 Civil Engineering aspirants.
00:00 Introduction to Fluid Mechanics & GATE Weightage
24:15 Viscosity, Newton's Law & Surface Tension
55:40 Dimensional Analysis & Buckingham Pi Theorem
01:15:00 GATE CE PYQ Drills`,
      },
      {
        id: 'ce-fm-07',
        youtubeVideoId: 'uFeFkjYTYSA',
        title: 'Fluid Mechanics 07 : Reynolds, Froude & Other Dimensionless Numbers | CE, ES | GATE 2027 Preparation',
        duration: '54:50',
        instructor: 'Mrigank Saurav Sir',
        views: '2.8K views',
        publishedAt: '2026-06-23',
        description: `Session By Mrigank Saurav Sir
Reynolds Number, Froude Number, Euler Number, Weber Number, Mach Number, Similarity & Dimensionless Analysis for GATE 2027.
00:00 Similitude & Model Laws Overview
18:30 Reynolds & Froude Number Applications
38:10 Euler, Weber & Mach Number Numericals`,
      },
    ],
  },
  {
    id: 'in-measurements',
    youtubePlaylistId: 'PLvTTv60o7qj8InstrumentationGATE',
    branch: 'IN',
    subject: 'Measurements & Instrumentation',
    title: 'Measurements & Electronic Instruments | GATE 2027 IN, EE & ECE',
    tagline: 'Measuring instruments, electronic instrumentation & error analysis for GATE 2027.',
    channelName: 'GATE Wallah ECE, EE, IN',
    instructor: 'Sathish Kumar Sir',
    totalHours: '5.2 hrs',
    level: 'Foundation',
    videos: [
      {
        id: 'in-m-01',
        youtubeVideoId: '1wpYut1k8h0',
        title: 'Measurement 01 : Measuring Instruments | GATE 2027 ECE, EE & IN Preparation',
        duration: '1:38:18',
        instructor: 'Sathish Kumar Sir',
        views: '2.1K views',
        publishedAt: '2026-11-12',
        description: `Session By Sathish Kumar Sir
Important concepts, instrument types, measurement principles and key parameters for GATE 2027 IN, EE & ECE.
00:00 Classification of Measuring Instruments
28:40 Deflecting, Controlling & Damping Torque
58:15 PMMC & Moving Iron Instruments
01:22:00 GATE Numericals`,
      },
      {
        id: 'in-m-02',
        youtubeVideoId: 'bDUwtpaXj2Q',
        title: 'Measurement 02 : Electronic Instruments | GATE 2027 ECE, EE & IN Preparation',
        duration: '1:49:55',
        instructor: 'Sathish Kumar Sir',
        views: '1.7K views',
        publishedAt: '2026-11-13',
        description: `Session By Sathish Kumar Sir
Electronic measuring instruments, CRO, digital voltmeters and practical measurement techniques for GATE 2027.
00:00 Cathode Ray Oscilloscope (CRO) & Lissajous Figures
39:20 Digital Voltmeters & Frequency Counters
01:18:00 Bridge Circuits & GATE PYQs`,
      },
      {
        id: 'in-m-03',
        youtubeVideoId: 'xzcoY46snok',
        title: 'Measurement 03 : Error Analysis | GATE 2027 ECE, EE & IN Preparation',
        duration: '1:43:56',
        instructor: 'Sathish Kumar Sir',
        views: '1.9K views',
        publishedAt: '2026-11-14',
        description: `Session By Sathish Kumar Sir
Accuracy, precision, absolute/relative/limiting errors and Gaussian error propagation for GATE 2027.
00:00 Static Characteristics, Accuracy & Precision
34:10 Limiting Errors & Combination of Errors
01:12:00 Statistical Error Analysis & PYQs`,
      },
    ],
  },
  {
    id: 'ch-thermodynamics',
    youtubePlaylistId: 'PLvTTv60o7qj8ChemicalThermoGATE',
    branch: 'CH',
    subject: 'Chemical Engineering Thermodynamics',
    title: 'Thermodynamics & Equilibrium | GATE 2027 Chemical Engineering',
    tagline: 'Solution thermodynamics, chemical reaction equilibrium & 2nd Law for GATE 2027 CH.',
    channelName: 'GATE Wallah - ME, CE, XE, CH, PI & ES',
    instructor: 'Gaurav Malik Sir',
    totalHours: '2.8 hrs',
    level: 'Foundation',
    videos: [
      {
        id: 'ch-thermo-04',
        youtubeVideoId: 'knVYYnmj_bc',
        title: 'Solution Thermodynamics 04 : Chemical Reaction Equilibrium | GATE 2027 Chemical Engineering',
        duration: '1:19:47',
        instructor: 'Gaurav Malik Sir',
        views: '1.5K views',
        publishedAt: '2026-11-28',
        description: `Session By Gaurav Malik Sir
Chemical reaction equilibrium, equilibrium constant, Gibbs free energy and reaction spontaneity for GATE 2027 CH.
00:00 Standard Gibbs Energy Change & Equilibrium Constant
27:30 Van't Hoff Equation & Temperature Dependence
54:15 Equilibrium Conversion Numericals`,
      },
      {
        id: 'ch-basic-04',
        youtubeVideoId: 'uaGHwK6uJHA',
        title: 'Basic Thermodynamics 04 : 2nd Law of Thermodynamics | GATE 2027 ME & CH Preparation',
        duration: '1:27:00',
        instructor: 'Shivam Dixit Sir',
        views: '2.4K views',
        publishedAt: '2026-10-28',
        description: `Session By Shivam Dixit Sir
Second Law of Thermodynamics, Carnot cycle, heat engines and entropy balance for GATE 2027 ME & CH.
00:00 Kelvin-Planck & Clausius Statements
32:10 Carnot Theorem & Thermodynamic Temperature Scale
01:02:00 Entropy Generation & GATE Numericals`,
      },
    ],
  },
  {
    id: 'pi-industrial-engineering',
    youtubePlaylistId: 'PLvTTv60o7qj8ProductionIndGATE',
    branch: 'PI',
    subject: 'Industrial & Production Engineering',
    title: 'Industrial Engineering | PPC, PERT & CPM | GATE 2027 PI, ME & XE',
    tagline: 'Production planning & control, network diagrams & critical path for GATE 2027 PI.',
    channelName: 'GATE Wallah - ME, CE, XE, CH, PI & ES',
    instructor: 'Aditya Pal Sir',
    totalHours: '2.1 hrs',
    level: 'Foundation',
    videos: [
      {
        id: 'pi-ie-02',
        youtubeVideoId: 'rATTmTd1KnU',
        title: 'Industrial Engineering 02 : Production Planning And Control | GATE 2027 ME & XE Preparation',
        duration: '56:10',
        instructor: 'Aditya Pal Sir',
        views: '1.8K views',
        publishedAt: '2026-11-17',
        description: `Session By Aditya Pal Sir
Production planning, routing, scheduling, loading, dispatching and sequencing for GATE 2027 PI, ME & XE.
00:00 Production Planning & Control Framework
21:40 Routing, Scheduling & Dispatching Rules
40:15 Johnson's Rule & Sequencing PYQs`,
      },
      {
        id: 'pi-ie-03',
        youtubeVideoId: '5Mf9aBRdQF8',
        title: 'Industrial Engineering 03 : PERT and CPM | GATE 2027 ME & XE Preparation',
        duration: '1:12:08',
        instructor: 'Aditya Pal Sir',
        views: '2.2K views',
        publishedAt: '2026-11-18',
        description: `Session By Aditya Pal Sir
Project scheduling, network diagrams, critical path, float calculations, expected time and variance for GATE 2027.
00:00 Network Diagrams & Fulkerson's Rule
26:30 Critical Path Method (CPM) & Float Calculations
50:45 PERT Variance & Probability Numericals`,
      },
    ],
  },
  {
    id: 'es-fluid-similarity',
    youtubePlaylistId: 'PLvTTv60o7qj8EnvironmentalGATE',
    branch: 'ES',
    subject: 'Environmental Fluid Mechanics',
    title: 'Environmental Fluid Mechanics & Similarity | GATE 2027 ES',
    tagline: 'Dimensionless numbers, fluid similitude & flow properties for GATE 2027 ES.',
    channelName: 'GATE Wallah - ME, CE, XE, CH, PI & ES',
    instructor: 'Mrigank Saurav Sir',
    totalHours: '2.4 hrs',
    level: 'Foundation',
    videos: [
      {
        id: 'es-fm-07',
        youtubeVideoId: 'uFeFkjYTYSA',
        title: 'Fluid Mechanics 07 : Reynolds, Froude & Other Dimensionless Numbers | CE, ES | GATE 2027 Preparation',
        duration: '54:50',
        instructor: 'Mrigank Saurav Sir',
        views: '2.8K views',
        publishedAt: '2026-06-23',
        description: `Session By Mrigank Saurav Sir
Reynolds Number, Froude Number, Euler Number, Weber Number, Mach Number, Similarity & Dimensionless Analysis for GATE 2027 ES & CE.
00:00 Similitude & Model Laws Overview
18:30 Reynolds & Froude Number Applications
38:10 Euler, Weber & Mach Number Numericals`,
      },
    ],
  },
  {
    id: 'ae-aerospace-roadmap',
    youtubePlaylistId: 'PLvTTv60o7qj8AerospaceGATE',
    branch: 'AE',
    subject: 'Aerospace Engineering',
    title: 'Aerospace Engineering | GATE 2027 AE Pattern & Preparation',
    tagline: 'GATE 2027 AE syllabus breakdown, new exam pattern & subject strategy.',
    channelName: 'GATE Wallah (English)',
    instructor: 'Vinod Kumar Datusliya Sir',
    totalHours: '0.4 hrs',
    level: 'One Shot',
    videos: [
      {
        id: 'ae-01',
        youtubeVideoId: '1Ziq3o8FgXo',
        title: 'GATE 2027 Aerospace Engineering Syllabus | GATE 2027 AE New Pattern | Biggest Changes Explained',
        duration: '23:25',
        instructor: 'Vinod Kumar Datusliya Sir',
        views: '3.1K views',
        publishedAt: '2026-07-21',
        description: `Session By Vinod Kumar Datusliya Sir
Complete GATE 2027 Aerospace Engineering syllabus walkthrough, Aerodynamics, Structures & Propulsion strategy.
00:00 GATE 2027 AE Exam Pattern & Syllabus Overview
08:40 High-Weightage Subjects: Aerodynamics, Structures & Propulsion
16:20 Preparation Roadmap & Subject Sequence`,
      },
    ],
  },
  {
    id: 'ra-robotics-automation',
    youtubePlaylistId: 'PLvTTv60o7qj8RoboticsGATE',
    branch: 'RA',
    subject: 'Robotics & Automation',
    title: 'Robotics & Automation (RA) | GATE 2027 New Syllabus & Full Course',
    tagline: 'Complete GATE 2027 RA syllabus breakdown, kinematics & control strategy.',
    channelName: 'GATE Wallah',
    instructor: 'Apuroop Telidevara Sir & Pankaj Shukla Sir',
    totalHours: '0.8 hrs',
    level: 'Crash Course',
    videos: [
      {
        id: 'ra-01',
        youtubeVideoId: 'Mz3jAiOYD-U',
        title: 'GATE 2027 Robotics and Automation | GATE 2027 New Syllabus | GATE Robotics & Automation Full Course',
        duration: '17:18',
        instructor: 'Apuroop Telidevara Sir & Pankaj Shukla Sir',
        views: '14.2K views',
        publishedAt: '2026-07-27',
        description: `Session By Apuroop Telidevara Sir & Pankaj Shukla Sir
Complete overview of the new GATE 2027 Robotics & Automation (RA) paper syllabus, core subjects and course roadmap.
00:00 GATE 2027 Robotics & Automation Paper Introduction
06:15 Core Syllabus: Kinematics, Dynamics, Control & AI
12:30 Eligibility & Target Opportunities (IITs & PSUs)`,
      },
      {
        id: 'ra-02',
        youtubeVideoId: 'q6jcuShnzeU',
        title: 'GATE 2027 Robotics & Automation (RA) Complete Syllabus | Best Preparation Strategy for EE & ECE',
        duration: '30:45',
        instructor: 'Varun Srivastava Sir',
        views: '6.8K views',
        publishedAt: '2026-08-08',
        description: `Session By Varun Srivastava Sir
Detailed GATE 2027 Robotics & Automation (RA) syllabus analysis and preparation strategy for EE, ECE and ME aspirants.
00:00 RA Paper Structure & Weightage Distribution
11:20 Control Systems, Sensors & Actuators Overlap
22:10 Study Plan for Dual-Paper Candidates`,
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
    id: 'vid-res-2',
    youtubeVideoId: 'kxTVEcUevYI',
    title: 'GATE 2026 Result Felicitation Ceremony | Engineers Ka Mahotsav',
    branch: 'ALL',
    year: '2026',
    category: 'Celebration',
    channelName: 'GATE Wallah',
    description:
      'Grand felicitation ceremony honoring GATE 2026 All India Rankers and top achievers across multiple branches.',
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
