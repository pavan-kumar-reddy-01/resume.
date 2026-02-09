import React from 'react';
import { useResume } from '../context/ResumeContext';
const LivePreview = () => {
    const { resumeData } = useResume();
    const { personalInfo } = resumeData;

    return (
        <div className="bg-white shadow-lg p-8 min-h-[29.7cm] w-[21cm] mx-auto border border-gray-200 relative" id="resume-preview">

            {/* Header */}
            <div className="text-center border-b-2 border-gray-800 pb-4 mb-4 pr-20"> {/* Added padding-right to avoid overlap with QR */}
                <h1 className="text-4xl font-bold text-gray-900 uppercase tracking-wider">{personalInfo.fullName || 'Your Name'}</h1>
                <div className="flex justify-center flex-wrap gap-4 mt-2 text-sm text-gray-600">
                    {personalInfo.email && <span>{personalInfo.email}</span>}
                    {personalInfo.phone && <span>• {personalInfo.phone}</span>}
                    {personalInfo.linkedin && <span>• {personalInfo.linkedin}</span>}
                </div>
                {personalInfo.summary && <p className="mt-4 text-left text-gray-700">{personalInfo.summary}</p>}
            </div>

            {/* Experience Section */}
            {resumeData.experience.length > 0 && (
                <div className="mt-6">
                    <h2 className="text-lg font-bold text-gray-800 border-b border-gray-300 uppercase tracking-widest mb-3">Experience</h2>
                    <div className="space-y-4">
                        {resumeData.experience.map(exp => (
                            <div key={exp.id}>
                                <div className="flex justify-between items-baseline">
                                    <h3 className="font-bold text-gray-900">{exp.title}</h3>
                                    <span className="text-sm text-gray-600">{exp.startDate} - {exp.endDate}</span>
                                </div>
                                <div className="text-gray-700 italic mb-1">{exp.company}</div>
                                <p className="text-sm text-gray-700 whitespace-pre-line">{exp.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Education Section */}
            {resumeData.education.length > 0 && (
                <div className="mt-6">
                    <h2 className="text-lg font-bold text-gray-800 border-b border-gray-300 uppercase tracking-widest mb-3">Education</h2>
                    <div className="space-y-4">
                        {resumeData.education.map(edu => (
                            <div key={edu.id}>
                                <div className="flex justify-between items-baseline">
                                    <h3 className="font-bold text-gray-900">{edu.school}</h3>
                                    <span className="text-sm text-gray-600">{edu.startDate} - {edu.endDate}</span>
                                </div>
                                <div className="text-gray-700">{edu.degree}</div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Skills Section */}
            {resumeData.skills.length > 0 && (
                <div className="mt-6">
                    <h2 className="text-lg font-bold text-gray-800 border-b border-gray-300 uppercase tracking-widest mb-3">Skills</h2>
                    <div className="flex flex-wrap gap-2">
                        {resumeData.skills.map(skill => (
                            <span key={skill.id} className="bg-gray-200 text-gray-800 px-2 py-1 rounded text-sm">
                                {skill.name} <span className="text-xs text-gray-500">({skill.level})</span>
                            </span>
                        ))}
                    </div>
                </div>
            )}

            {/* Placeholder for when empty */}
            {resumeData.experience.length === 0 && resumeData.education.length === 0 && resumeData.skills.length === 0 && (
                <div className="text-gray-400 text-center mt-10 italic">
                    Start adding your experience, education, and skills to see them here.
                </div>
            )}
        </div>
    );
};

export default LivePreview;
