// @ts-check
/** @typedef {{id:number,title:string,area:string,problem:string,work:string,result:string,tools:string[],flow?:string[],image?:string,repo?:string,status?:string,personal:boolean}} Project */
/** @type {Project[]} */
const projects = [
  {
    "id": 4,
    "title": "Digital Assets Analytics Pipeline",
    "area": "Data engineering",
    "problem": "Turn a stream of individual trades into prices and volume that analysts can query.",
    "work": "I built a Kafka and PySpark pipeline, handled late events with watermarks and modeled the results in dbt.",
    "result": "A live Power BI dashboard queries one-minute open, high, low, close and volume data through DirectQuery.",
    "tools": [
      "Kafka",
      "Avro",
      "PySpark",
      "TimescaleDB",
      "dbt",
      "Power BI"
    ],
    "flow": [
      "Kraken WebSocket",
      "Kafka + Avro",
      "PySpark windows",
      "TimescaleDB",
      "dbt models",
      "Power BI"
    ],
    "image": "assets/img/4.webp",
    "repo": "https://github.com/AII-projects/DigitalAssetsAnalyticsPipeline",
    "personal": true
  },
  {
    "id": 1,
    "title": "Faster Diffusion",
    "area": "Machine learning",
    "problem": "Diffusion samplers repeatedly compute similar encoder features.",
    "work": "I cached encoder features and compared three samplers, checking image quality with FID and CLIP.",
    "result": "Inference ran 41% faster with DPM-Solver, 27% faster with DDIM and 22% faster with DPM-Solver++. Quality scores stayed within baseline variance.",
    "tools": [
      "PyTorch",
      "DDIM",
      "DPM-Solver"
    ],
    "image": "assets/img/1.webp",
    "repo": "https://github.com/AakashKTo/GenAIProject",
    "personal": true
  },
  {
    "id": 6,
    "title": "ML Portfolio Optimization",
    "area": "Data science",
    "problem": "Can return forecasts inform portfolio allocation without using future information?",
    "work": "For my master’s capstone, I trained XGBoost and other models to forecast stock returns. I compared mean-variance and Black-Litterman portfolios using walk-forward backtests.",
    "result": "I built a Streamlit dashboard to compare portfolio allocations, historical returns and risk across strategies.",
    "tools": [
      "Python",
      "XGBoost",
      "Black-Litterman",
      "Streamlit"
    ],
    "flow": [
      "Return forecasts",
      "Portfolio optimization",
      "Walk-forward backtest",
      "Streamlit"
    ],
    "personal": true,
    "repo": "https://github.com/AakashKTo/Portfolio-Optimization",
    "status": "Completed"
  },
  {
    "id": 3,
    "title": "Slack Python Q&A Bot",
    "area": "Python development",
    "problem": "Repeated Python questions interrupt support teams in Slack.",
    "work": "The bot receives channel messages and direct messages through webhooks, then searches a knowledge base.",
    "result": "Users receive a response inside Slack without switching tools.",
    "tools": [
      "Slack API",
      "Python",
      "NLP"
    ],
    "image": "assets/img/3.webp",
    "repo": "https://github.com/AII-projects/slackbot",
    "personal": false
  },
  {
    "id": 2,
    "title": "Text Sentiment Analysis",
    "area": "Natural language processing",
    "problem": "Short posts contain slang, emoji and irregular grammar.",
    "work": "The pipeline preprocesses noisy Twitter text and fine-tunes ALBERT for three-way classification.",
    "result": "The classifier assigns one of three sentiment labels to each post.",
    "tools": [
      "ALBERT",
      "Transformers",
      "Hugging Face"
    ],
    "image": "assets/img/2.webp",
    "repo": "https://github.com/AakashKTo/TextSentimentAnalysis",
    "personal": false
  }
]
/** @typedef {{company:string,role:string,dates:string,summary:string,details:string,tools:string[]}} Job */
/** @type {{projects:Project[],name:string,role:string,pitch:string,core:string[],links:Record<string,string>,jobs:Job[],impact:string[][],skills:Record<string,string[]>,education:string[][],note:string,achievement:string,contact:string}} */
module.exports = {projects,
  "name": "Aakash Tomar",
  "role": "Python Software Engineer · AI/ML · Data Engineering",
  "pitch": "I build Python services, machine learning models and data pipelines. At Oodles, I cut database load by 30% with Redis caching and SQL tuning.",
  "core": [
    "Python",
    "Django",
    "SQL",
    "PyTorch",
    "Kafka",
    "PySpark"
  ],
  "links": {
    "Resume": "resume/resume.pdf",
    "Projects": "#projects",
    "GitHub": "https://github.com/AakashKTo",
    "LinkedIn": "https://www.linkedin.com/in/aakashkt/",
    "Email": "mailto:aktomar@asu.edu"
  },
  "jobs": [
    {
      "company": "Integrated Travel",
      "role": "AI Engineer",
      "dates": "Oct 2026 – Present",
      "summary": "I designed a transport comparison engine for Canadian travelers.",
      "details": "The engine compares taxis, public transit and ride-hailing by cost, travel time and reliability, adjusting for winter weather.",
      "tools": []
    },
    {
      "company": "Oodles Technologies",
      "role": "Senior Associate Consultant",
      "dates": "May 2022 – Aug 2024",
      "summary": "I built and supported Django microservices for a trading platform, reducing database load by 30% with Redis and SQL tuning.",
      "details": "I designed SQL schemas, handled on-call support and built real-time group chat with WebSockets. I added retries to scheduled tasks and used RabbitMQ for notifications. I mentored two junior engineers and helped the team deliver 20% faster.",
      "tools": [
        "Python",
        "Django",
        "SQL",
        "Redis",
        "WebSockets",
        "RabbitMQ"
      ]
    }
  ],
  "impact": [
    [
      "30%",
      "less database load at Oodles"
    ],
    [
      "41%",
      "faster DPM-Solver inference"
    ],
    [
      "20%",
      "faster team delivery at Oodles"
    ]
  ],
  "skills": {
    "Software development": [
      "Python",
      "Django",
      "Flask",
      "REST APIs",
      "Redis",
      "RabbitMQ",
      "WebSockets",
      "SQL",
      "Git",
      "Docker"
    ],
    "AI & machine learning": [
      "PyTorch",
      "TensorFlow",
      "Keras",
      "Hugging Face",
      "Transformers",
      "LLMs",
      "OpenCV",
      "MediaPipe"
    ],
    "Data engineering": [
      "Kafka",
      "Avro",
      "PySpark",
      "ETL",
      "TimescaleDB",
      "dbt",
      "AWS"
    ],
    "Data science & analytics": [
      "Pandas",
      "XGBoost",
      "Power BI",
      "Tableau",
      "Excel",
      "Streamlit"
    ],
    "Engineering practices": [
      "Schema design",
      "Query plans",
      "Indexing",
      "Retries",
      "Idempotency",
      "CRON",
      "Monitoring"
    ]
  },
  "education": [
    [
      "M.S. in Data Science, Analytics & Engineering",
      "Arizona State University · May 2026 · GPA 3.83"
    ],
    [
      "B.Tech. in Computer Science",
      "DIT University · May 2022"
    ]
  ],
  "note":"A trade can reach the pipeline after its minute has ended. I used event-time windows in PySpark to group trades by when they occurred. Watermarks let the stream account for late arrivals while limiting how long it retains window state. The resulting one-minute candles feed TimescaleDB, where dbt models support a Power BI dashboard.",
  "achievement": "I earned three consecutive quarterly awards at Oodles for contributions to core product milestones.",
  "contact": "I’m open to Python development, AI/ML, data science, analytics and data engineering roles."
}
