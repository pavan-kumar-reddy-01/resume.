import React from 'react';

const AnalysisModal = ({ isOpen, onClose, score, feedback, loading }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full flex items-center justify-center z-50">
            <div className="relative p-5 border w-full max-w-md shadow-lg rounded-md bg-white">
                <div className="mt-3 text-center">
                    <h3 className="text-lg leading-6 font-medium text-gray-900">Resume Analysis</h3>

                    {loading ? (
                        <div className="mt-4 py-4">
                            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
                            <p className="mt-2 text-gray-600">Analyzing your resume...</p>
                        </div>
                    ) : (
                        <>
                            <div className="mt-4 flex items-center justify-center">
                                <div className={`rounded-full h-24 w-24 flex items-center justify-center border-4 text-3xl font-bold ${score >= 80 ? 'border-green-500 text-green-600' :
                                        score >= 50 ? 'border-yellow-500 text-yellow-600' : 'border-red-500 text-red-600'
                                    }`}>
                                    {score}
                                </div>
                            </div>

                            <div className="mt-4 text-left">
                                <h4 className="font-bold text-gray-700 mb-2">Feedback:</h4>
                                {feedback.length > 0 ? (
                                    <ul className="list-disc pl-5 space-y-1 text-sm text-gray-600">
                                        {feedback.map((item, index) => (
                                            <li key={index}>{item}</li>
                                        ))}
                                    </ul>
                                ) : (
                                    <p className="text-green-600 text-sm">Great job! Your resume looks strong.</p>
                                )}
                            </div>
                        </>
                    )}

                    <div className="items-center px-4 py-3">
                        <button
                            id="ok-btn"
                            className="px-4 py-2 bg-blue-500 text-white text-base font-medium rounded-md w-full shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-300"
                            onClick={onClose}
                        >
                            Close
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AnalysisModal;
