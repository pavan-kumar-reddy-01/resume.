import React from 'react';
import { useResume } from '../context/ResumeContext';

const ExperienceForm = () => {
    const { resumeData, addExperience, removeExperience, updateExperience } = useResume();

    return (
        <div className="bg-white shadow px-4 py-5 sm:rounded-lg sm:p-6 mt-6">
            <div className="md:grid md:grid-cols-3 md:gap-6">
                <div className="md:col-span-1">
                    <h3 className="text-lg font-medium leading-6 text-gray-900">Work Experience</h3>
                    <p className="mt-1 text-sm text-gray-500">
                        Highlight your past roles and achievements.
                    </p>
                    <button
                        type="button"
                        onClick={addExperience}
                        className="mt-4 inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                    >
                        Add Experience
                    </button>
                </div>
                <div className="mt-5 md:mt-0 md:col-span-2 space-y-6">
                    {resumeData.experience.map((exp) => (
                        <div key={exp.id} className="border-b pb-4 last:border-b-0 last:pb-0">
                            <div className="grid grid-cols-6 gap-6">
                                <div className="col-span-6 sm:col-span-3">
                                    <label className="block text-sm font-medium text-gray-700">Job Title</label>
                                    <input
                                        type="text"
                                        value={exp.title}
                                        onChange={(e) => updateExperience(exp.id, 'title', e.target.value)}
                                        className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md p-2 border"
                                    />
                                </div>
                                <div className="col-span-6 sm:col-span-3">
                                    <label className="block text-sm font-medium text-gray-700">Company</label>
                                    <input
                                        type="text"
                                        value={exp.company}
                                        onChange={(e) => updateExperience(exp.id, 'company', e.target.value)}
                                        className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md p-2 border"
                                    />
                                </div>
                                <div className="col-span-6 sm:col-span-3">
                                    <label className="block text-sm font-medium text-gray-700">Start Date</label>
                                    <input
                                        type="text"
                                        placeholder="MM/YYYY"
                                        value={exp.startDate}
                                        onChange={(e) => updateExperience(exp.id, 'startDate', e.target.value)}
                                        className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md p-2 border"
                                    />
                                </div>
                                <div className="col-span-6 sm:col-span-3">
                                    <label className="block text-sm font-medium text-gray-700">End Date</label>
                                    <input
                                        type="text"
                                        placeholder="MM/YYYY or Present"
                                        value={exp.endDate}
                                        onChange={(e) => updateExperience(exp.id, 'endDate', e.target.value)}
                                        className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md p-2 border"
                                    />
                                </div>
                                <div className="col-span-6">
                                    <label className="block text-sm font-medium text-gray-700">Description</label>
                                    <textarea
                                        rows={3}
                                        value={exp.description}
                                        onChange={(e) => updateExperience(exp.id, 'description', e.target.value)}
                                        className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md p-2 border"
                                        placeholder="Responsibilities and achievements..."
                                    />
                                </div>
                            </div>
                            <div className="mt-2 text-right">
                                <button
                                    type="button"
                                    onClick={() => removeExperience(exp.id)}
                                    className="text-red-600 hover:text-red-800 text-sm font-medium"
                                >
                                    Remove
                                </button>
                            </div>
                        </div>
                    ))}
                    {resumeData.experience.length === 0 && (
                        <div className="text-gray-500 text-sm italic">No experience added yet.</div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ExperienceForm;
