import { useState } from 'react';

interface ExportReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  onExport: (options: ExportOptions) => void;
}

interface ExportOptions {
  format: 'pdf' | 'csv';
  dateRange: '7d' | '30d' | '90d' | 'all';
  includeMood: boolean;
  includeJournal: boolean;
  includeSymptoms: boolean;
  includeInsights: boolean;
  includeGraphs: boolean;
}

const ExportReportModal = ({ isOpen, onClose, onExport }: ExportReportModalProps) => {
  const [format, setFormat] = useState<'pdf' | 'csv'>('pdf');
  const [dateRange, setDateRange] = useState<'7d' | '30d' | '90d' | 'all'>('30d');
  const [includeMood, setIncludeMood] = useState(true);
  const [includeJournal, setIncludeJournal] = useState(true);
  const [includeSymptoms, setIncludeSymptoms] = useState(true);
  const [includeInsights, setIncludeInsights] = useState(true);
  const [includeGraphs, setIncludeGraphs] = useState(true);

  if (!isOpen) return null;

  const handleExport = () => {
    onExport({
      format,
      dateRange,
      includeMood,
      includeJournal,
      includeSymptoms,
      includeInsights,
      includeGraphs
    });
  };

  const getDateRangeLabel = () => {
    switch (dateRange) {
      case '7d': return 'Last 7 days';
      case '30d': return 'Last 30 days';
      case '90d': return 'Last 90 days';
      case 'all': return 'All time';
    }
  };

  return (
    <>
      <div 
        className="fixed inset-0 bg-black/50 z-50"
        onClick={onClose}
      ></div>
      <div className="fixed left-0 right-0 bottom-0 bg-white rounded-t-3xl z-50 p-6 max-h-[85vh] overflow-y-auto">
        <div className="flex justify-center mb-4">
          <div className="w-10 h-1 rounded-full bg-gray-300"></div>
        </div>

        <h2 className="text-xl font-bold text-gray-900 mb-2">Export Report</h2>
        <p className="text-sm text-gray-600 mb-6">Choose what to include in your health report</p>

        {/* Format Selection */}
        <div className="mb-6">
          <label className="text-sm font-semibold text-gray-900 mb-3 block">Export Format</label>
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => setFormat('pdf')}
              className={`p-4 rounded-xl border-2 transition-all cursor-pointer ${
                format === 'pdf'
                  ? 'border-pink-500 bg-pink-50'
                  : 'border-gray-200 bg-white hover:border-gray-300'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  format === 'pdf' ? 'bg-pink-500' : 'bg-gray-100'
                }`}>
                  <i className={`ri-file-pdf-line text-xl ${
                    format === 'pdf' ? 'text-white' : 'text-gray-600'
                  }`}></i>
                </div>
                <div className="text-left">
                  <p className="text-sm font-semibold text-gray-900">PDF Report</p>
                  <p className="text-xs text-gray-500">Formatted document</p>
                </div>
              </div>
            </button>

            <button
              onClick={() => setFormat('csv')}
              className={`p-4 rounded-xl border-2 transition-all cursor-pointer ${
                format === 'csv'
                  ? 'border-pink-500 bg-pink-50'
                  : 'border-gray-200 bg-white hover:border-gray-300'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  format === 'csv' ? 'bg-pink-500' : 'bg-gray-100'
                }`}>
                  <i className={`ri-file-excel-line text-xl ${
                    format === 'csv' ? 'text-white' : 'text-gray-600'
                  }`}></i>
                </div>
                <div className="text-left">
                  <p className="text-sm font-semibold text-gray-900">CSV Data</p>
                  <p className="text-xs text-gray-500">Raw data export</p>
                </div>
              </div>
            </button>
          </div>
        </div>

        {/* Date Range */}
        <div className="mb-6">
          <label className="text-sm font-semibold text-gray-900 mb-3 block">Date Range</label>
          <div className="grid grid-cols-2 gap-2">
            {[
              { value: '7d', label: 'Last 7 days' },
              { value: '30d', label: 'Last 30 days' },
              { value: '90d', label: 'Last 90 days' },
              { value: 'all', label: 'All time' }
            ].map((option) => (
              <button
                key={option.value}
                onClick={() => setDateRange(option.value as any)}
                className={`px-4 py-3 rounded-lg text-sm font-medium transition-all cursor-pointer whitespace-nowrap ${
                  dateRange === option.value
                    ? 'bg-pink-500 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        {/* Content Selection */}
        <div className="mb-6">
          <label className="text-sm font-semibold text-gray-900 mb-3 block">Include in Report</label>
          <div className="space-y-2">
            <label className="flex items-center justify-between p-4 bg-gray-50 rounded-xl cursor-pointer hover:bg-gray-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-yellow-100 flex items-center justify-center">
                  <span className="text-xl">😊</span>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">Mood Check-ins</p>
                  <p className="text-xs text-gray-500">Daily mood logs & trends</p>
                </div>
              </div>
              <input
                type="checkbox"
                checked={includeMood}
                onChange={(e) => setIncludeMood(e.target.checked)}
                className="w-5 h-5 text-pink-500 rounded focus:ring-pink-500"
              />
            </label>

            <label className="flex items-center justify-between p-4 bg-gray-50 rounded-xl cursor-pointer hover:bg-gray-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center">
                  <i className="ri-book-open-line text-xl text-purple-600"></i>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">Journal Entries</p>
                  <p className="text-xs text-gray-500">Written reflections</p>
                </div>
              </div>
              <input
                type="checkbox"
                checked={includeJournal}
                onChange={(e) => setIncludeJournal(e.target.checked)}
                className="w-5 h-5 text-pink-500 rounded focus:ring-pink-500"
              />
            </label>

            <label className="flex items-center justify-between p-4 bg-gray-50 rounded-xl cursor-pointer hover:bg-gray-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-pink-100 flex items-center justify-center">
                  <i className="ri-heart-pulse-line text-xl text-pink-600"></i>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">Symptom Logs</p>
                  <p className="text-xs text-gray-500">Physical symptoms tracked</p>
                </div>
              </div>
              <input
                type="checkbox"
                checked={includeSymptoms}
                onChange={(e) => setIncludeSymptoms(e.target.checked)}
                className="w-5 h-5 text-pink-500 rounded focus:ring-pink-500"
              />
            </label>

            <label className="flex items-center justify-between p-4 bg-gray-50 rounded-xl cursor-pointer hover:bg-gray-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center">
                  <i className="ri-lightbulb-line text-xl text-orange-600"></i>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">AI Insights</p>
                  <p className="text-xs text-gray-500">Pattern analysis & recommendations</p>
                </div>
              </div>
              <input
                type="checkbox"
                checked={includeInsights}
                onChange={(e) => setIncludeInsights(e.target.checked)}
                className="w-5 h-5 text-pink-500 rounded focus:ring-pink-500"
              />
            </label>

            {format === 'pdf' && (
              <label className="flex items-center justify-between p-4 bg-gray-50 rounded-xl cursor-pointer hover:bg-gray-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                    <i className="ri-line-chart-line text-xl text-blue-600"></i>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">Charts & Graphs</p>
                    <p className="text-xs text-gray-500">Visual data representations</p>
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={includeGraphs}
                  onChange={(e) => setIncludeGraphs(e.target.checked)}
                  className="w-5 h-5 text-pink-500 rounded focus:ring-pink-500"
                />
              </label>
            )}
          </div>
        </div>

        {/* Summary */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-6">
          <div className="flex items-start gap-3">
            <i className="ri-information-line text-blue-600 text-xl"></i>
            <div>
              <p className="text-sm font-medium text-blue-900 mb-1">Export Summary</p>
              <p className="text-xs text-blue-700">
                Your {format.toUpperCase()} report will include {getDateRangeLabel().toLowerCase()} of data.
                {format === 'pdf' && ' The report will be formatted for easy sharing with healthcare providers.'}
              </p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 py-3 border border-gray-300 text-gray-700 rounded-xl font-semibold hover:bg-gray-50 cursor-pointer whitespace-nowrap"
          >
            Cancel
          </button>
          <button
            onClick={handleExport}
            className="flex-1 py-3 bg-pink-500 text-white rounded-xl font-semibold hover:bg-pink-600 cursor-pointer whitespace-nowrap flex items-center justify-center gap-2"
          >
            <i className="ri-download-line"></i>
            Export Report
          </button>
        </div>
      </div>
    </>
  );
};

export default ExportReportModal;
