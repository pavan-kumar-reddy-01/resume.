import React from 'react';
import { ResumeProvider } from './context/ResumeContext';
import Layout from './components/Layout';
import ResumeForm from './components/ResumeForm';
import LivePreview from './components/LivePreview';
import './index.css';

function App() {
  return (
    <ResumeProvider>
      <Layout>
        <div className="lg:grid lg:grid-cols-12 lg:gap-8">
          {/* Form Section */}
          <div className="lg:col-span-5 xl:col-span-4 overflow-y-auto max-h-[calc(100vh-8rem)] pr-2">
            <ResumeForm />
          </div>

          {/* Preview Section */}
          <div className="mt-8 lg:mt-0 lg:col-span-7 xl:col-span-8">
            <div className="sticky top-6">
              <h2 className="text-lg font-medium text-gray-900 mb-4 lg:hidden">Live Preview</h2>
              <div className="overflow-x-auto pb-4">
                <LivePreview />
              </div>
            </div>
          </div>
        </div>
      </Layout>
    </ResumeProvider>
  );
}

export default App;
