import finsight1 from "../assets/images/finsight1.jpg";
import finsight2 from "../assets/images/finsight2.jpg";
import finsight3 from "../assets/images/finsight3.jpg";
import emojislot from "../assets/images/emojislot.jpg";
import pace1 from "../assets/images/pace1.jpg";
import pace2 from "../assets/images/pace2.jpg";
import pace3 from "../assets/images/pace3.jpg";
import screenerDashboard from "../assets/images/screener-dashboard.webp";
import screenerMcpApp from "../assets/images/screener-mcp-app.webp";

// Personal projects, agent-driven.
// `figures` are captioned screenshots shown between the description and the stack line.
export const projects = [
  {
    id: "stock-screener",
    title: "Stock Screener",
    description: [
      "A screen for US stocks that uses the PEG ratio and earnings-quality checks. I started it in spring 2026, when the market looked overvalued, to find stocks that the AI boom had not yet lifted.",
      "Later I added an MCP App interface to explore that format.",
    ],
    figures: [
      {
        src: screenerDashboard,
        width: 1500,
        height: 814,
        alt: "Stock Screener web dashboard showing PEG-ranked demo stocks",
        caption: "Web dashboard with seeded demo data (made-up tickers).",
      },
      {
        src: screenerMcpApp,
        width: 1500,
        height: 842,
        alt: "Stock Screener MCP App in Claude Desktop showing flagged demo stocks and a detail panel",
        caption: "The MCP App inside Claude Desktop, also running on demo data.",
      },
    ],
    stack: ["Python", "React", "TypeScript", "SQLite", "pytest"],
    link: "https://github.com/gbrds/Stock_Screener",
  },
];

// School projects, built file by file in ChatGPT chats.
export const schoolProjects = [
  {
    id: "finsight",
    title: "FinSight",
    team: true,
    year: "Q4 2025",
    description: [
      "A personal finance and investment tracker with a Node.js/Express backend, a REST API and PostgreSQL, a Python price pipeline using yfinance, and a React frontend.",
      "I was acting team lead and backend developer: architecture, data modelling, and the integration between the API, database and price pipeline.",
    ],
    stack: ["Express.js", "Node.js", "React", "Python", "PostgreSQL"],
    link: "https://github.com/gbrds/FinSight",
    images: [
      { src: finsight1, alt: "FinSight dashboard showing portfolio value, a value chart and a top holdings table" },
      { src: finsight2, alt: "FinSight portfolio page with total value, gain and loss, and a positions table" },
      { src: finsight3, alt: "FinSight personal finance page with balance, income, expenses, a spending chart and recent transactions" },
    ],
  },
  {
    id: "emoji-slot",
    title: "Emoji Slot",
    year: "Q2 2025",
    description: [
      "A playable slot machine built as a React application. It has five winning lines, weighted randomness, boosts after losing streaks and nerfs after big wins.",
      "Jackpot data is stored in a JSON file, and a JS config file holds the game logic and payout settings. State is managed with Context and a reducer.",
    ],
    stack: ["React"],
    link: "https://github.com/gbrds/slot-machine-game-react",
    liveLink: "https://vs24holdt.ita.voco.ee/emoji_slot/",
    images: [
      { src: emojislot, alt: "Emoji Slot game with a three-by-three grid of emoji, jackpot, balance and bet controls" },
    ],
  },
  {
    id: "pace",
    title: "PACE",
    team: true,
    year: "Q4 2025",
    description: [
      "A walking RPG app that turns daily steps into gameplay progression, built with React Native (Expo).",
      "I was a backend developer, using Supabase for authentication and user data. The app is still a work in progress.",
    ],
    stack: ["Expo", "TypeScript", "PostgreSQL"],
    link: "https://github.com/CarlRobertMots/PACE",
    imagesPortrait: true,
    images: [
      { src: pace1, alt: "PACE login screen over a pixel-art cabin scene" },
      { src: pace2, alt: "PACE character screen with a pixel-art knight, health and experience bars, and stats" },
      { src: pace3, alt: "PACE weekly step count of 26100 with a bar for each day" },
    ],
  },
];
