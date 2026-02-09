import React from 'react';
import { useResume } from '../context/ResumeContext';
import ExperienceForm from './ExperienceForm';
import EducationForm from './EducationForm';
import SkillsForm from './SkillsForm';

const ResumeForm = () => {
    const { resumeData, updatePersonalInfo } = useResume();

    const handlePersonalInfoChange = (e) => {
        const { name, value } = e.target;
        updatePersonalInfo({ [name]: value });
    };

    return (
        <div className="space-y-6 pb-20">
            <div className="bg-white shadow px-4 py-5 sm:rounded-lg sm:p-6">
                <div className="md:grid md:grid-cols-3 md:gap-6">
                    <div className="md:col-span-1">
                        <h3 className="text-lg font-medium leading-6 text-gray-900">Personal Information</h3>
                        <p className="mt-1 text-sm text-gray-500">
                            Basic details for recruiters to contact you.
                        </p>
                    </div>
                    <div className="mt-5 md:mt-0 md:col-span-2">
                        <div className="grid grid-cols-6 gap-6">
                            <div className="col-span-6 sm:col-span-4">
                                <label htmlFor="fullName" className="block text-sm font-medium text-gray-700">Full Name</label>
                                <input
                                    type="text"
                                    name="fullName"
                                    id="fullName"
                                    value={resumeData.personalInfo.fullName}
                                    onChange={handlePersonalInfoChange}
                                    className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md p-2 border"
                                />
                            </div>

                            <div className="col-span-6 sm:col-span-4">
                                <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email address</label>
                                <input
                                    type="email"
                                    name="email"
                                    id="email"
                                    value={resumeData.personalInfo.email}
                                    onChange={handlePersonalInfoChange}
                                    className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md p-2 border"
                                />
                            </div>

                            <div className="col-span-6 sm:col-span-4">
                                <label htmlFor="phone" className="block text-sm font-medium text-gray-700">Phone Number</label>
                                <input
                                    type="text"
                                    name="phone"
                                    id="phone"
                                    value={resumeData.personalInfo.phone}
                                    onChange={handlePersonalInfoChange}
                                    className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md p-2 border"
                                />
                            </div>

                            <div className="col-span-6">
                                <label htmlFor="linkedin" className="block text-sm font-medium text-gray-700">LinkedIn / Portfolio URL</label>
                                <input
                                    type="text"
                                    name="linkedin"
                                    id="linkedin"
                                    value={resumeData.personalInfo.linkedin}
                                    onChange={handlePersonalInfoChange}
                                    className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md p-2 border"
                                    placeholder="https://linkedin.com/in/yourprofile"
                                />

                            </div>

                            <div className="col-span-6">
                                <label htmlFor="summary" className="block text-sm font-medium text-gray-700">Professional Summary</label>
                                <div className="mt-1">
                                    <textarea
                                        id="summary"
                                        name="summary"
                                        rows={3}
                                        value={resumeData.personalInfo.summary}
                                        onChange={handlePersonalInfoChange}
                                        className="shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border border-gray-300 rounded-md p-2"
                                        placeholder="Briefly describe your professional background and goals..."
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <ExperienceForm />
            <EducationForm />
            <SkillsForm />
        </div>
    );
};

export default ResumeForm;
