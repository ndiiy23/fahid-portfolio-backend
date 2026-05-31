const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Portfolio data
const portfolioData = {
  name: "Fahid Majid",
  degree: "Bachelor of Data Science",
  university: "EASTC",
  year: 3,
  available: true,
  skills: [
    { name: "Python", level: "Advanced", score: 90 },
    { name: "Machine Learning", level: "Intermediate", score: 75 },
    { name: "SQL", level: "Advanced", score: 85 },
    { name: "Data Visualization", level: "Intermediate", score: 78 },
    { name: "Apache Spark", level: "Intermediate", score: 65 },
    { name: "Pandas / NumPy", level: "Advanced", score: 88 },
    { name: "Statistics", level: "Intermediate", score: 72 },
    { name: "Cloud Computing", level: "Learning", score: 55 }
  ],
  projects: [
    {
      id: 1,
      title: "Transaction Data Pipeline",
      category: "Data Engineering",
      description: "Automated ETL pipeline using Medallion Architecture for banking transaction data.",
      tech: ["Apache Spark", "Delta Lake", "Airflow"]
    },
    {
      id: 2,
      title: "Customer Churn Predictor",
      category: "Machine Learning",
      description: "Classification model to predict customer churn with 87% accuracy.",
      tech: ["Python", "Scikit-learn", "XGBoost"]
    },
    {
      id: 3,
      title: "Sales Dashboard",
      category: "Data Analysis",
      description: "Interactive sales analytics dashboard with real-time KPI tracking.",
      tech: ["Python", "Plotly", "Pandas"]
    }
  ],
  contact: {
    email: "fahid.majid@example.com",
    github: "github.com/fahidmajid",
    linkedin: "linkedin.com/in/fahidmajid"
  }
};

// Routes

// GET /  - health check
app.get('/', (req, res) => {
  res.json({
    status: 'ok',
    message: 'Fahid Majid Portfolio API is running',
    endpoints: [
      'GET /api/profile',
      'GET /api/skills',
      'GET /api/projects',
      'GET /api/projects/:id',
      'GET /api/contact'
    ]
  });
});

// GET /api/profile  - full profile
app.get('/api/profile', (req, res) => {
  res.json({
    name: portfolioData.name,
    degree: portfolioData.degree,
    university: portfolioData.university,
    year: portfolioData.year,
    available: portfolioData.available,
    skills: portfolioData.skills.map(s => s.name),
    projects: portfolioData.projects.length
  });
});

// GET /api/skills  - all skills
app.get('/api/skills', (req, res) => {
  res.json({
    count: portfolioData.skills.length,
    skills: portfolioData.skills
  });
});

// GET /api/projects  - all projects
app.get('/api/projects', (req, res) => {
  res.json({
    count: portfolioData.projects.length,
    projects: portfolioData.projects
  });
});

// GET /api/projects/:id  - single project
app.get('/api/projects/:id', (req, res) => {
  const project = portfolioData.projects.find(p => p.id === parseInt(req.params.id));
  if (!project) {
    return res.status(404).json({ error: 'Project not found' });
  }
  res.json(project);
});

// GET /api/contact  - contact info
app.get('/api/contact', (req, res) => {
  res.json(portfolioData.contact);
});

app.listen(PORT, () => {
  console.log(`Fahid Majid Portfolio API running on port ${PORT}`);
});
