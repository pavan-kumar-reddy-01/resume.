import React from 'react';
import { useResume } from '../context/ResumeContext';

const SkillsForm = () => {
    const { resumeData, addSkill, removeSkill, updateSkill } = useResume();

    return (
        <div className="bg-white shadow px-4 py-5 sm:rounded-lg sm:p-6 mt-6">
            <div className="md:grid md:grid-cols-3 md:gap-6">
                <div className="md:col-span-1">
                    <h3 className="text-lg font-medium leading-6 text-gray-900">Skills</h3>
                    <p className="mt-1 text-sm text-gray-500">
                        List your technical and soft skills.
                    </p>
                    <button
                        type="button"
                        onClick={addSkill}
                        className="mt-4 inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                    >
                        Add Skill
                    </button>
                </div>
                <div className="mt-5 md:mt-0 md:col-span-2">
                    <div className="grid grid-cols-6 gap-4">
                        {resumeData.skills.map((skill) => (
                            <div key={skill.id} className="col-span-6 sm:col-span-3 lg:col-span-2 bg-gray-50 p-3 rounded-md border relative">
                                <input
                                    type="text"
                                    value={skill.name}
                                    onChange={(e) => updateSkill(skill.id, 'name', e.target.value)}
                                    className="focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md p-1 border mb-2"
                                    placeholder="Skill Name"
                                />
                                <select
                                    value={skill.level}
                                    onChange={(e) => updateSkill(skill.id, 'level', e.target.value)}
                                    className="focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md p-1 border"
                                >
                                    <option>Beginner</option>
                                    <option>Intermediate</option>
                                    <option>Advanced</option>
                                    <option>Expert</option>
                                </select>
                                <button
                                    type="button"
                                    onClick={() => removeSkill(skill.id)}
                                    className="absolute top-1 right-1 text-gray-400 hover:text-red-600"
                                >
                                    &times;
                                </button>
                            </div>
                        ))}
                        {resumeData.skills.length === 0 && (
                            <div className="col-span-6 text-gray-500 text-sm italic">No skills added yet.</div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SkillsForm;
