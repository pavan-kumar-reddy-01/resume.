// Native fetch is available in Node 18+

async function testAPI() {
    const baseUrl = 'http://localhost:5000';

    console.log('Testing Keywords API...');
    try {
        const keywordsRes = await fetch(`${baseUrl}/api/keywords?jobTitle=software%20engineer`);
        const keywordsData = await keywordsRes.json();
        console.log('Keywords for Software Engineer:', keywordsData.suggestions.slice(0, 5));
    } catch (err) {
        console.error('Keywords API failed:', err.message);
    }

    console.log('\nTesting Scoring API...');
    const resumeData = {
        personalInfo: {
            fullName: 'John Doe',
            email: 'john@example.com',
            phone: '123-456-7890',
            linkedin: 'https://linkedin.com/in/johndoe'
        },
        experience: [
            {
                title: 'Developer',
                company: 'Tech Corp',
                description: 'Built React apps and used Node.js for backend services.'
            }
        ],
        education: [{ school: 'Uni', degree: 'BS CS' }],
        skills: [{ name: 'React', level: 'Intermediate' }, { name: 'Node.js', level: 'Advanced' }]
    };

    try {
        const scoreRes = await fetch(`${baseUrl}/api/score`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ resumeData, jobTitle: 'software engineer' })
        });
        const scoreData = await scoreRes.json();
        console.log('Score Result:', scoreData);
    } catch (err) {
        console.error('Scoring API failed:', err.message);
    }
}

// Check if fetch is available (Node 18+)
if (!globalThis.fetch) {
    console.log("Fetch not found, please run with Node 18+ or install node-fetch");
} else {
    testAPI();
}
