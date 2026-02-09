const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { getKeywords } = require('./utils/keywords');
const { calculateScore } = require('./utils/scoring');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Routes
app.get('/', (req, res) => {
  res.send('Resume Builder API is running');
});

// ATS Optimization Endpoint
app.get('/api/keywords', (req, res) => {
  const { jobTitle } = req.query;
  const suggestions = getKeywords(jobTitle);
  res.json({ jobTitle, suggestions });
});

// Resume Scoring Endpoint
app.post('/api/score', (req, res) => {
  const { resumeData, jobTitle } = req.body;
  if (!resumeData) {
    return res.status(400).json({ error: 'Missing resume data' });
  }

  const result = calculateScore(resumeData, jobTitle);
  res.json(result);
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
