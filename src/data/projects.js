
import { imageUrl } from './imageUrl'

export const projects = [
  // 1. ESP32 Wi-Fi Controlled Robot Car
  {
    id: 'esp32-wifi-robot-car',
    title: 'ESP32 Wi-Fi Controlled Robot Car',
    category: 'iot',
    thumbnail: '/images/car.jpg',
    shortDescription:
      'A 2WD robot car prototype built with ESP32, L298N motor driver, and an ultrasonic sensor. The car can be controlled through a web interface over Wi-Fi and supports basic obstacle detection.',
    tech: [
      'ESP32',
      'Arduino IDE',
      'L298N Motor Driver',
      'DC Gear Motors',
      'HC-SR04 Ultrasonic Sensor',
      'Wi-Fi Access Point',
      'Arduino WebServer',
    ],
    details: {
      overview: null,
      problem: null,
      objectives: [],
      features: [],
      role: null,

      process: [
        'Preparing the ESP32, L298N motor driver, DC motors, and ultrasonic sensor',
        'Connecting the ESP32 GPIO pins to the motor driver',
        'Setting up the power supply and common ground connections',
        'Programming motor direction and speed control',
        'Configuring ESP32 as a Wi-Fi Access Point',
        'Creating a web interface for remote car control',
        'Connecting the HC-SR04 sensor for distance measurement',
        'Testing wireless movement and basic obstacle detection',
      ],

      screenshots: [
      {
        src: '/images/Shot.png',
        caption: 'remote web control',
      },
      
    ],

      challenges: [],

      results: [
        'Built a basic 2WD robot car prototype using ESP32.',
        'Implemented wireless movement control through a local web interface.',
        'Explored Wi-Fi Access Point and web server functionality.',
        'Practiced DC motor control and ultrasonic distance measurement.',
      ],

      repo: null,
      demo: null,
    },
  },

  // 2. Mobile Monitoring System for Probing Operations
  {
    id: 'probing-monitoring',
    title: 'Mobile Monitoring System for Probing Operations',
    category: 'software',
    thumbnail: '/images/prob.jpg',
    shortDescription:
      'A mobile monitoring system developed during an internship to support PLN probing operations through centralized customer data management, field activity monitoring, and automated data synchronization.',
    tech: [
      'Flutter',
      'PHP REST API',
      'MySQL',
      'JWT',
      'Google Apps Script',
      'Google Sheets',
      'Google Maps',
    ],
    details: {
      overview: null,
      problem: null,
      objectives: [],
      features: [],
      role: null,

      process: [
        'Identifying the operational needs of the probing process',
        'Designing mobile screens and customer data workflows',
        'Connecting the Flutter application to the PHP REST API',
        'Integrating application data with MySQL',
        'Implementing customer status tracking and map functionality',
        'Configuring Google Apps Script and Google Sheets synchronization',
        'Testing application workflows and data consistency',
      ],

      challenges: [],

      results: [
        'Developed a mobile interface for managing more than 500 customer records.',
        'Supported probing activity monitoring across four ULP areas in Gresik.',
        'Reduced dependence on separate manual forms and spreadsheet recaps.',
        'Connected mobile data management with automated Google Sheets synchronization.',
      ],

      repo: 'https://github.com/bilahf/probing',
      demo: null,
    },
  },

  // 3. Point of Sale & Inventory Management System
  {
    id: 'laravel-13-pos-inventory',
    title: 'Point of Sale (POS) & Inventory Management System',
    category: 'software',
    thumbnail: '/images/kasir.jpg',
    shortDescription:
      'A web-based Point of Sale and Inventory Management System built with Laravel 13, featuring product management, cashier transactions, shopping cart, checkout, transaction history, and automatic stock management. Deployed using Docker, Nginx, and VPS with a custom domain and HTTPS.',
    tech: [
      'Laravel 13',
      'PHP 8.4',
      'MySQL',
      'Blade',
      'Tailwind CSS',
      'Vite',
      'Laravel Breeze',
      'Docker',
      'Docker Compose',
      'Nginx',
      'Git',
      'GitHub',
      'VPS (Debian)',
      'Domain & DNS',
      'HTTPS/SSL',
      "Let's Encrypt",
    ],
    details: {
      overview: null,
      problem: null,
      objectives: [],
      features: [],
      role: null,

      process: [
        'Setting up the Laravel 13 development environment',
        'Configuring MySQL database and application environment',
        'Developing product and category management',
        'Implementing authentication and cashier transactions',
        'Developing shopping cart, checkout, and transaction history',
        'Implementing stock validation and automatic stock deduction',
        'Building frontend assets using Vite and Tailwind CSS',
        'Configuring Docker and Docker Compose',
        'Setting up Laravel, MySQL, and Nginx containers',
        'Preparing a Debian VPS and deploying the application',
        'Configuring the custom domain and DNS records',
        'Installing HTTPS/SSL certificates using Let’s Encrypt',
        'Testing the application through the custom domain',
      ],

      challenges: [],

      results: [
        'Developed a web-based POS and inventory management application.',
        'Implemented product management, cashier transactions, and automatic stock updates.',
        'Containerized the application using Docker and Docker Compose.',
        'Deployed the application to a Debian-based VPS with Nginx and MySQL.',
        'Connected the application to a custom domain with HTTPS.',
      ],

      repo: null,
      demo: null,
    },
  },

  // 4. ESP32 RGB LED Web Control
  {
    id: 'esp32-rgb-led-web-control',
    title: 'ESP32 RGB LED Web Control',
    category: 'iot',
    thumbnail: '/images/led.jpg',
    shortDescription:
      'An RGB LED control system built with ESP32, allowing users to select LED colors and control power through a simple web interface connected via Wi-Fi Access Point.',
    tech: [
      'ESP32',
      'Arduino IDE',
      'RGB LED',
      'PWM Control',
      'Wi-Fi Access Point',
      'Arduino WebServer',
      'HTML',
      'CSS',
      'JavaScript',
      'HTTP Communication',
    ],
    details: {
      overview: null,
      problem: null,
      objectives: [],
      features: [],
      role: null,

      process: [
        'Preparing the ESP32 board, RGB LED, and resistors',
        'Connecting the RGB LED channels to ESP32 GPIO pins',
        'Setting up the common ground connection',
        'Programming RGB LED control using PWM',
        'Configuring ESP32 as a Wi-Fi Access Point',
        'Setting up a local web server using Arduino WebServer',
        'Creating an HTML, CSS, and JavaScript control interface',
        'Testing LED color and power control through a browser',
      ],

      screenshots: [
      {
        src: '/images/sht.png',
        caption: 'remote web control',
      },
      
    ],

      challenges: [],

      results: [
        'Developed a basic web-based RGB LED control system using ESP32.',
        'Implemented wireless communication through a local Wi-Fi Access Point.',
        'Created a browser interface for color selection and LED power control.',
        'Practiced basic HTTP communication, GPIO, and PWM control.',
      ],

      repo: null,
      demo: null,
    },
  },

  // 5. Arduino 4-DOF Robotic Arm
  {
    id: 'arduino-4dof-robotic-arm',
    title: 'Arduino 4-DOF Robotic Arm',
    category: 'iot',
    thumbnail: '/images/robot.jpeg',
    shortDescription:
      'A 4-DOF robotic arm prototype built with Arduino and four servo motors, designed to demonstrate basic robotic movement and multi-axis positioning through servo control.',
    tech: [
      'Arduino',
      'Arduino IDE',
      'SG90 Servo Motors',
      'Joystick Modules',
      'PWM Control',
    ],
    details: {
      overview: null,
      problem: null,
      objectives: [],
      features: [],
      role: null,

      process: [
        'Preparing the Arduino board, four SG90 servo motors, and joystick modules',
        'Connecting servo signal wires to the assigned Arduino pins',
        'Writing the Arduino sketch to control servo positions',
        'Mapping joystick input values to servo movement',
        'Testing individual servo movements and joint coordination',
        'Checking power supply requirements and common ground connections',
        'Adjusting the control logic based on movement tests',
      ],

      challenges: [],

      results: [
        'Built a prototype for exploring four-axis robotic arm movement.',
        'Practiced Arduino programming and multi-servo control.',
        'Gained practical experience with joystick input and circuit wiring.',
        'Learned about external power requirements for multiple servo motors.',
      ],

      repo: null,
      demo: null,
    },
  },

  // 6. AI Multi-Agent Video Generation Pipeline
  {
    id: 'n8n-ai-video-generation-pipeline',
    title: 'AI Multi-Agent Video Generation Pipeline',
    category: 'ai',
    thumbnail: '/images/aivid.png',
    shortDescription:
      'An automated multi-agent video generation pipeline built with n8n, Gemini AI, and Qwen Tools, integrating the Wan 2.6 video generation model to generate content ideas, captions, structured prompts, and 5-second before-and-after videos. Integrated Google Sheets for data logging and Google Drive for automatic video storage.',
    tech: [
      'n8n',
      'Gemini AI',
      'Qwen Tools',
      'Wan 2.6',
      'AI Video Generation',
      'Multi-Agent Workflow',
      'Prompt Engineering',
      'Google Sheets',
      'Google Drive',
      'API Integration',
      'Workflow Automation',
    ],
    details: {
      overview: null,
      problem: null,
      objectives: [],
      features: [],
      role: null,

      process: [
        'Designing the automated workflow using n8n',
        'Configuring multiple AI agents and workflow connections',
        'Integrating Gemini AI for content ideas and captions',
        'Using Qwen Tools to generate structured video prompts',
        'Connecting the Wan 2.6 model for AI video generation',
        'Generating 5-second before-and-after videos',
        'Integrating Google Sheets for workflow data logging',
        'Configuring Google Drive for automatic video storage',
        'Testing the workflow from content generation to video storage',
      ],

      challenges: [],

      results: [
        'Created an automated multi-agent video generation workflow using n8n.',
        'Integrated Gemini AI and Qwen Tools for content and prompt generation.',
        'Generated 5-second before-and-after videos using the Wan 2.6 model.',
        'Automated content data logging through Google Sheets.',
        'Configured automatic video storage using Google Drive.',
      ],

      repo: null,
      demo: null,
    },
  },

  // 7. Daily News Mobile Application
  {
    id: 'daily-news-mobile',
    title: 'Daily News Mobile Application',
    category: 'software',
    thumbnail: '/images/news.png',
    shortDescription:
      'An Android news application developed during the Bank Mandiri Mobile Apps Developer Project-Based Internship Program, using NewsAPI to retrieve and display news articles.',
    tech: [
      'Kotlin',
      'Jetpack Compose',
      'Retrofit',
      'REST API',
      'NewsAPI',
      'Kotlin Coroutines',
      'Android Studio',
    ],
    details: {
      overview: null,
      problem: null,
      objectives: [],
      features: [],
      role: null,

      process: [
        'Setting up the Android project in Android Studio',
        'Designing the user interface with Jetpack Compose',
        'Configuring Retrofit for REST API requests',
        'Mapping API responses into application data models',
        'Loading news data asynchronously with Kotlin Coroutines',
        'Implementing the article listing and browsing interface',
        'Testing API responses and mobile screen behavior',
      ],

      challenges: [],

      results: [
        'Built a native Android application that retrieves news data from NewsAPI.',
        'Applied Kotlin and Jetpack Compose for mobile interface development.',
        'Practiced REST API integration and asynchronous data handling.',
      ],

      repo: null,
      demo: null,
    },
  },

  // 8. AI Workflow Automation & Intelligent Data Processing
  {
    id: 'ai-workflow-automation',
    title: 'AI Workflow Automation & Intelligent Data Processing',
    category: 'ai',
    thumbnail: '/images/ai.jpg',
    shortDescription:
      'A collection of AI-powered automation workflows built with n8n to streamline data extraction, transformation, processing, and storage through API integrations and AI services.',
    tech: [
      'n8n',
      'AI Agents',
      'OpenRouter',
      'API Integration',
      'Google Sheets',
      'Workflow Automation',
    ],
    details: {
      overview: null,
      problem: null,
      objectives: [],
      features: [],
      role: null,

      process: [
        'Identifying repetitive tasks suitable for automation',
        'Designing workflow nodes and data flow in n8n',
        'Configuring API credentials and HTTP requests',
        'Connecting AI services through OpenRouter',
        'Adding conditional logic and data transformation',
        'Integrating workflow outputs with Google Sheets where required',
        'Testing workflow execution and handling unsuccessful requests',
      ],

      challenges: [],

      results: [
        'Created reusable workflows for multi-step automation tasks.',
        'Connected AI services with external APIs and productivity tools.',
        'Automated several repetitive data-processing steps.',
      ],

      repo: 'https://github.com/bilahf/workflows',
      demo: null,
    },
  },

  // 9. Industrial Energy Consumption Forecasting System
  {
    id: 'industrial-energy-forecasting',
    title: 'Industrial Energy Consumption Forecasting System',
    category: 'software',
    thumbnail: '/images/listr.jpg',
    shortDescription:
      'A web-based forecasting system developed as a final thesis project to analyze and predict industrial electricity consumption using historical PLN data and Fuzzy Time Series Cheng.',
    tech: [
      'Laravel',
      'RStudio',
      'Microsoft Excel',
      'Fuzzy Time Series Cheng',
      'Statistical Analysis',
      'Data Forecasting',
      'MySQL',
    ],
    details: {
      overview: null,
      problem: null,
      objectives: [],
      features: [],
      role: null,

      process: [
        'Collecting historical electricity consumption records',
        'Preparing and checking the dataset using Microsoft Excel',
        'Analyzing the data and applying the forecasting method',
        'Implementing forecasting calculations and evaluation',
        'Developing the web application with Laravel and MySQL',
        'Displaying historical data and forecasting results',
        'Comparing forecast outputs against actual consumption values',
      ],

      challenges: [],

      results: [
        'Developed a web-based electricity consumption forecasting system.',
        'Applied the Fuzzy Time Series Cheng method to historical consumption data.',
        'Achieved a MAPE of 5.78% for the selected 48-period configuration.',
        'Recorded an absolute percentage error of 10.51% for the June 2025 forecast comparison.',
      ],

      repo: 'https://github.com/bilahf/forecast',
      demo: null,
    },
  },

  // 10. Mortgage Trading & Profitability Analysis Dashboard
  {
    id: 'mortgage-profitability-dashboard',
    title: 'Mortgage Trading & Profitability Analysis Dashboard',
    category: 'data',
    thumbnail: '/images/mortgage.jpg',
    shortDescription:
      'An interactive Power BI dashboard designed to analyze mortgage trading performance, pricing drivers, revenue, and profitability through data transformation and visualization.',
    tech: [
      'Power BI',
      'Power Query',
      'DAX',
      'Data Cleaning',
      'Data Visualization',
      'Business Intelligence',
    ],
    details: {
      overview: null,
      problem: null,
      objectives: [],
      features: [],
      role: null,

      process: [
        'Reviewing the available business dataset',
        'Cleaning and transforming data in Power Query',
        'Defining relevant revenue and profitability metrics',
        'Creating calculated measures using DAX',
        'Designing KPI cards and supporting visualizations',
        'Organizing dashboard elements into a clear report layout',
        'Checking the consistency of displayed metrics',
      ],

      challenges: [],

      results: [
        'Created a visual overview of mortgage trading and profitability indicators.',
        'Organized revenue, gross profit, and margin metrics into a unified report.',
        'Practiced data transformation, DAX calculations, and dashboard design.',
      ],

      repo: null,
      demo: null,
    },
  },


// Customer Churn Analysis Dashboard
// Customer Churn Analysis - Excel Case Study
{
  id: 'customer-churn-analysis',
  title: 'Customer Churn Analysis - Excel Case Study',
  category: 'data',
  thumbnail: '/images/churn.jpg',
  shortDescription:
    'An Excel-based customer churn analysis project focused on identifying high-risk customer segments, examining churn drivers, and presenting business insights to support customer retention strategies.',
  tech: [
    'Microsoft Excel',
    'PivotTable',
    'PivotChart',
    'Excel Formulas',
    'COUNTIF',
    'COUNTIFS',
    'IF',
    'Data Cleaning',
    'Data Analysis',
    'Data Visualization',
  ],
  details: {
    overview:
      'An analytical project based on the Databel telecommunications case study, using Microsoft Excel to explore customer churn patterns, identify high-risk customer segments, and analyze the main reasons behind customer attrition.',
    problem:
      'The company faces a customer churn rate of 26.86%, requiring further analysis to understand which customer segments are more likely to leave and what factors contribute to customer churn.',
    objectives: [
      'Calculate and examine the overall customer churn rate',
      'Identify customer segments with the highest churn rates',
      'Analyze churn patterns based on age and data consumption',
      'Identify the main reasons contributing to customer churn',
      'Provide insights to support customer retention strategies',
    ],
    features: [
      'Customer churn rate calculation',
      'Churn analysis by age group',
      'Churn comparison based on data consumption',
      'Customer churn reasons analysis',
      'PivotTable summaries and PivotChart visualizations',
    ],
    role:
      'Performed data preparation, customer segmentation, churn analysis, and data visualization using Microsoft Excel to identify patterns and communicate business insights.',
    process: [
      'Reviewing the Databel telecommunications customer dataset',
      'Inspecting and organizing customer records in Microsoft Excel',
      'Cleaning and preparing data for further analysis',
      'Using Excel formulas such as COUNTIF and COUNTIFS to calculate customer counts and churn rates',
      'Grouping customers into age segments using conditional formulas',
      'Creating PivotTables to summarize churn patterns by customer characteristics',
      'Using PivotCharts to visualize churn distribution and contributing factors',
      'Interpreting the results to identify high-risk customer segments',
    ],
    challenges: [
      'Identifying customer segments with the highest churn rates',
      'Comparing churn patterns across different customer characteristics',
      'Turning summarized customer data into actionable business insights',
    ],
    results: [
      'Identified an overall customer churn rate of 26.86%.',
      'Found that competitor-related factors, including better offers and better devices, were major reasons for customer churn.',
      'Identified senior customers as a high-risk segment, with a churn rate of approximately 44%.',
      'Found that customers with monthly data consumption below 5 GB were more vulnerable to churn.',
      'Provided analytical insights to support more competitive pricing, bundling, and targeted customer retention strategies.',
    ],
    repo: null,
    demo: null,
  },
},
// ASEAN COVID-19 Data Analysis Dashboard
{
  id: 'asean-covid19-analysis-dashboard',
  title: 'ASEAN COVID-19 Data Analysis Dashboard',
  category: 'data',
  thumbnail: '/images/sap.jpg',
  shortDescription:
    'An interactive SAP Analytics Cloud dashboard designed to explore COVID-19 trends across ASEAN countries through country-level comparisons, testing statistics, and time-series visualizations.',
  tech: [
    'SAP Analytics Cloud',
    'Data Modeling',
    'Data Visualization',
    'Business Intelligence',
    'Time-Series Analysis',
    'Data Exploration',
  ],
  details: {
    overview:
      'A data analysis and visualization project developed as part of ASEAN Data Science Explorers 2026 using SAP Analytics Cloud. The dashboard presents COVID-19 statistics across ASEAN countries to explore differences in new cases, testing activity, and changes in pandemic trends over time.',
    problem:
      'COVID-19 statistics across ASEAN countries need to be organized and visualized to make country-level comparisons and changes in pandemic trends easier to understand.',
    objectives: [
      'Compare new COVID-19 cases across ASEAN countries',
      'Explore COVID-19 testing distribution by country',
      'Monitor new case trends over time',
      'Present pandemic statistics through interactive visualizations',
    ],
    features: [
      'New COVID-19 cases comparison by country',
      'COVID-19 testing statistics by country',
      'Time-series visualization of new cases',
      'Date-range filtering and trend exploration',
      'Combined visualization of selected COVID-19 indicators',
    ],
    role:
      'Worked with COVID-19 data in SAP Analytics Cloud to explore country-level statistics, analyze trends, and organize findings into an interactive analytical dashboard.',
    process: [
      'Exploring the COVID-19 dataset covering ASEAN countries',
      'Preparing and organizing data for analysis in SAP Analytics Cloud',
      'Creating visual comparisons of new cases across countries',
      'Visualizing new COVID-19 testing statistics by location',
      'Building time-series charts to examine changes in daily new cases',
      'Arranging charts and indicators into a structured analytical story',
      'Exploring dashboard filters to compare data across locations and periods',
    ],
    challenges: [
      'Organizing multiple COVID-19 indicators into meaningful visualizations',
      'Comparing statistics across countries with different data distributions',
      'Presenting time-based data in a clear and understandable format',
    ],
    results: [
      'Created a SAP Analytics Cloud dashboard presenting COVID-19 statistics across ASEAN countries.',
      'Visualized new cases by country, with Indonesia showing the highest displayed value at 1,632,248.',
      'Compared testing activity across countries, with the Philippines showing the highest displayed value at 10,646,366.',
      'Presented new COVID-19 case trends over the July 2020–July 2021 period.',
      'Developed practical experience in data exploration, visualization, and business intelligence using SAP Analytics Cloud.',
    ],
    repo: null,
    demo: null,
  },
},





  // 11. Cloud Media Server Deployment
  {
    id: 'cloud-media-server',
    title: 'Cloud Media Server Deployment',
    category: 'software',
    thumbnail: '/images/cloud.jpg',
    shortDescription:
      'A cloud deployment project using Google Cloud Compute Engine and Cloud Storage to demonstrate virtual machine hosting, web server configuration, and cloud-based media delivery.',
    tech: [
      'Google Cloud',
      'Compute Engine',
      'Cloud Storage',
      'Linux',
      'Apache HTTP Server',
      'HTML',
    ],
    details: {
      overview: null,
      problem: null,
      objectives: [],
      features: [],
      role: null,

      process: [
        'Preparing the Google Cloud project and required services',
        'Creating a virtual machine using Compute Engine',
        'Configuring the Linux server environment',
        'Installing and configuring Apache HTTP Server',
        'Preparing the web page and media resources',
        'Uploading media files to Cloud Storage',
        'Testing access to the deployed web page and media URLs',
      ],

      challenges: [],

      results: [
        'Deployed a Linux-based web server on Google Cloud Compute Engine.',
        'Configured Apache HTTP Server to serve web content.',
        'Used Cloud Storage for media asset hosting.',
        'Practiced basic cloud deployment and storage configuration.',
      ],

      repo: null,
      demo: null,
    },
  },
]
