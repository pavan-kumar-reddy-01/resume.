const keywords = {
    'software engineer': [
        'JavaScript', 'React', 'Node.js', 'Python', 'Java', 'C++', 'SQL', 'NoSQL',
        'AWS', 'Docker', 'Kubernetes', 'CI/CD', 'Git', 'Agile', 'Scrum',
        'REST API', 'GraphQL', 'System Design', 'Algorithms', 'Data Structures',
        'Microservices', 'Testing', 'Debugging', 'Performance Optimization'
    ],
    'frontend developer': [
        'HTML', 'CSS', 'JavaScript', 'React', 'Vue', 'Angular', 'TypeScript',
        'Responsive Design', 'Web Accessibility', 'WCAG', 'Redux', 'Context API',
        'Webpack', 'Vite', 'Tailwind CSS', 'Sass', 'Figma', 'UI/UX'
    ],
    'backend developer': [
        'Node.js', 'Express', 'Python', 'Django', 'Flask', 'Java', 'Spring Boot',
        'Go', 'Ruby on Rails', 'SQL', 'PostgreSQL', 'MongoDB', 'Redis',
        'AWS', 'Azure', 'GCP', 'Docker', 'Kubernetes', 'API Design', 'Authentication'
    ],
    'data scientist': [
        'Python', 'R', 'SQL', 'Machine Learning', 'Deep Learning', 'TensorFlow',
        'PyTorch', 'Scikit-Learn', 'Pandas', 'NumPy', 'Data Visualization',
        'Tableau', 'Power BI', 'Statistics', 'Probability', 'Big Data', 'Spark', 'Hadoop'
    ],
    'product manager': [
        'Product Strategy', 'Roadmap', 'User Stories', 'Agile', 'Scrum', 'Kanban',
        'Jira', 'Confluence', 'Market Research', 'Competitor Analysis', 'A/B Testing',
        'Data Analysis', 'Stakeholder Management', 'Communication', 'Leadership'
    ],
    'marketing manager': [
        'Digital Marketing', 'SEO', 'SEM', 'Content Marketing', 'Social Media Marketing',
        'Email Marketing', 'Google Analytics', 'CRM', 'HubSpot', 'Salesforce',
        'Campaign Management', 'Brand Strategy', 'Copywriting', 'Public Relations'
    ]
};

const getKeywords = (jobTitle) => {
    if (!jobTitle) return [];

    const normalizedTitle = jobTitle.toLowerCase();

    // Exact match
    if (keywords[normalizedTitle]) {
        return keywords[normalizedTitle];
    }

    // Partial match
    for (const key in keywords) {
        if (normalizedTitle.includes(key) || key.includes(normalizedTitle)) {
            return keywords[key];
        }
    }

    // Default keywords if no match found
    return ['Communication', 'Teamwork', 'Problem Solving', 'Adaptability', 'Time Management'];
};

module.exports = { getKeywords };
