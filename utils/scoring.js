const { getKeywords } = require('./keywords');

const calculateScore = (resumeData, jobTitle) => {
    let score = 0;
    const feedback = [];
    const maxScore = 100;

    // 1. Personal Info (10 points)
    if (resumeData.personalInfo.fullName && resumeData.personalInfo.email && resumeData.personalInfo.phone) {
        score += 10;
    } else {
        feedback.push('Incomplete personal information. Please add Name, Email, and Phone.');
    }

    // 2. Experience (30 points)
    if (resumeData.experience && resumeData.experience.length > 0) {
        score += 20;
        // Bonus for description length/quality
        const hasDetailedDescription = resumeData.experience.some(exp => exp.description && exp.description.length > 50);
        if (hasDetailedDescription) {
            score += 10;
        } else {
            feedback.push('Expand your experience descriptions to include more details about your achievements.');
        }
    } else {
        feedback.push('Work experience is missing. This is a critical section for recruiters.');
    }

    // 3. Education (15 points)
    if (resumeData.education && resumeData.education.length > 0) {
        score += 15;
    } else {
        feedback.push('Education section is missing.');
    }

    // 4. Skills & Keywords (30 points)
    if (resumeData.skills && resumeData.skills.length > 0) {
        score += 10;

        // Check keyword matching if job title is provided
        if (jobTitle) {
            const targetKeywords = getKeywords(jobTitle);
            const userSkills = resumeData.skills.map(s => s.name.toLowerCase());
            const userExperience = resumeData.experience.map(e => e.description.toLowerCase()).join(' ');

            const matchedKeywords = targetKeywords.filter(k =>
                userSkills.includes(k.toLowerCase()) || userExperience.includes(k.toLowerCase())
            );

            const matchPercentage = matchedKeywords.length / targetKeywords.length;

            if (matchPercentage > 0.5) {
                score += 20;
            } else if (matchPercentage > 0.2) {
                score += 10;
                feedback.push(`Try to include more keywords relevant to ${jobTitle}: ${targetKeywords.slice(0, 5).join(', ')}`);
            } else {
                feedback.push(`Your resume is missing key skills for a ${jobTitle}. Consider adding: ${targetKeywords.slice(0, 5).join(', ')}`);
            }
        } else {
            // Generic points if no job title
            if (resumeData.skills.length >= 5) {
                score += 20;
            } else {
                score += 10;
                feedback.push('Add more skills to showcase your expertise.');
            }
        }
    } else {
        feedback.push('Skills section is empty. ATS systems rely heavily on skills.');
    }

    // 5. LinkedIn/Portfolio (15 points)
    if (resumeData.personalInfo.linkedin || resumeData.personalInfo.portfolio) {
        score += 15;
    } else {
        feedback.push('Adding a LinkedIn profile or Portfolio URL increases credibility.');
    }

    return {
        score: Math.min(score, maxScore),
        feedback
    };
};

module.exports = { calculateScore };
