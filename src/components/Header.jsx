

import React, { useState } from 'react';
import html2pdf from 'html2pdf.js';
import { useResume } from '../context/ResumeContext';
import AnalysisModal from './AnalysisModal';

const Header = () => {
    const { resumeData } = useResume();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [scoreData, setScoreData] = useState({ score: 0, feedback: [] });
    const [loading, setLoading] = useState(false);

    const handleDownload = () => {
        const element = document.getElementById('resume-preview');
        const opt = {
            margin: 0,
            filename: 'my-resume.pdf',
            image: { type: 'jpeg', quality: 0.98 },
            html2canvas: { scale: 2 },
            jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
        };

        html2pdf().set(opt).from(element).save();
    };

    const handleAnalyze = async () => {
        setIsModalOpen(true);
        setLoading(true);
        try {
            const response = await fetch('http://localhost:5000/api/score', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    resumeData,
                    jobTitle: 'software engineer' // Defaulting for demo
                }),
            });
            const data = await response.json();
            setScoreData(data);
        } catch (error) {
            console.error("Error analyzing resume:", error);
            setScoreData({ score: 0, feedback: ['Error connecting to server. Make sure the backend is running.'] });
        } finally {
            setLoading(false);
        }
    };

    return (
        <header className="bg-white shadow relative z-20">
            <AnalysisModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                score={scoreData.score}
                feedback={scoreData.feedback}
                loading={loading}
            />
            <div className="max-w-7xl mx-auto py-4 px-4 sm:px-6 lg:px-8 flex justify-between items-center">
                <h1 className="text-2xl font-bold text-gray-900">Resume Builder</h1>
                <div className="flex space-x-4">
                    <button
                        onClick={handleAnalyze}
                        className="bg-purple-600 hover:bg-purple-700 text-white font-medium py-2 px-4 rounded-md transition duration-150 ease-in-out"
                    >
                        Score My Resume
                    </button>
                    <button
                        onClick={handleDownload}
                        className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-md transition duration-150 ease-in-out"
                    >
                        Download PDF
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Header;
