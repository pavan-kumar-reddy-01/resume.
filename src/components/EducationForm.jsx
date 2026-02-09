import React from 'react';
import { useResume } from '../context/ResumeContext';

const EducationForm = () => {
    const { resumeData, addEducation, removeEducation, updateEducation } = useResume();

    return (
        <div className="bg-white shadow px-4 py-5 sm:rounded-lg sm:p-6 mt-6">
            <div className="md:grid md:grid-cols-3 md:gap-6">
                <div className="md:col-span-1">
                    <h3 className="text-lg font-medium leading-6 text-gray-900">Education</h3>
                    <p className="mt-1 text-sm text-gray-500">
                        Your academic background.
                    </p>
                    <button
                        type="button"
                        onClick={addEducation}
                        className="mt-4 inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                    >
                        Add Education
                    </button>
                </div>
                <div className="mt-5 md:mt-0 md:col-span-2 space-y-6">
                    {resumeData.education.map((edu) => (
                        <div key={edu.id} className="border-b pb-4 last:border-b-0 last:pb-0">
                            <div className="grid grid-cols-6 gap-6">
                                <div className="col-span-6 sm:col-span-3">
                                    <label className="block text-sm font-medium text-gray-700">School/University</label>
                                    <input
                                        type="text"
                                        value={edu.school}
                                        onChange={(e) => updateEducation(edu.id, 'school', e.target.value)}
                                        className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md p-2 border"
                                    />
                                </div>
                                <div className="col-span-6 sm:col-span-3">
                                    <label className="block text-sm font-medium text-gray-700">Degree/Major</label>
                                    <input
                                        type="text"
                                        value={edu.degree}
                                        onChange={(e) => updateEducation(edu.id, 'degree', e.target.value)}
                                        className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md p-2 border"
                                    />
                                </div>
                                <div className="col-span-6 sm:col-span-3">
                                    <label className="block text-sm font-medium text-gray-700">Start Date</label>
                                    <input
                                        type="text"
                                        placeholder="MM/YYYY"
                                        value={edu.startDate}
                                        onChange={(e) => updateEducation(edu.id, 'startDate', e.target.value)}
                                        className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md p-2 border"
                                    />
                                </div>
                                <div className="col-span-6 sm:col-span-3">
                                    <label className="block text-sm font-medium text-gray-700">End Date</label>
                                    <input
                                        type="text"
                                        placeholder="MM/YYYY"
                                        value={edu.endDate}
                                        onChange={(e) => updateEducation(edu.id, 'endDate', e.target.value)}
                                        className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md p-2 border"
                                    />
                                </div>
                            </div>
                            <div className="mt-2 text-right">
                                <button
                                    type="button"
                                    onClick={() => removeEducation(edu.id)}
                                    className="text-red-600 hover:text-red-800 text-sm font-medium"
                                >
                                    Remove
                                </button>
                            </div>
                        </div>
                    ))}
                    {resumeData.education.length === 0 && (
                        <div className="text-gray-500 text-sm italic">No education added yet.</div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default EducationForm;
