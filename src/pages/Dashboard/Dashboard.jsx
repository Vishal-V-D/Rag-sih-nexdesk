// Dashboard.jsx
"use client"

import { useState } from "react"
import { useAppStore } from "../../store/appStore"
import { BarChart3, TrendingUp, Files, Clock, Database, Activity, PieChart, Calendar, Filter, Zap, Users, ShieldCheck, Cpu, Brain, Lightbulb, MessageSquare, Target, ActivitySquare, GitCommit } from "lucide-react"

// --- NEW IMPORTS FOR RECHARTS ---
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer, 
  AreaChart, 
  Area 
} from 'recharts';
// --- END NEW IMPORTS ---


// Custom Tooltip Component for Recharts - More Power BI Style!
const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white dark:bg-zinc-900/90 p-3 border border-gray-200 dark:border-zinc-700 rounded-lg shadow-xl backdrop-blur-sm">
        <p className="text-base font-bold text-gray-900 dark:text-stone-50 mb-2">{`${label} - Performance`}</p>
        {payload.map((item, index) => (
            <p key={index} style={{ color: item.color }} className="text-sm font-medium">
                {`${item.name}: ${item.value}`}
                {item.dataKey === 'latency' ? ' ms' : '%'}
            </p>
        ))}
      </div>
    );
  }

  return null;
};


export default function Dashboard() {
  const { indexedFiles, notes, tasks } = useAppStore()
  const [timeRange, setTimeRange] = useState("7d")

  // --- Expanded Mock Analytics Data for a RAG Engine ---
  const analytics = {
    // Core Metrics
    totalFiles: indexedFiles.length || 1247,
    totalSize: "2.4 GB",
    avgFileSize: "1.9 MB",
    indexingSpeed: "45 files/min",
    
    // RAG Engine Performance Metrics (New Focus)
    searchQueries: 156,
    queryLatency: "850 ms", // Time for RAG response
    retrievalHitRate: 89.2, // % of queries that found relevant documents
    contextTokenCount: 125000, // Total tokens processed by the LLM
    answerQualityScore: 4.6, // Based on user feedback (out of 5.0)
    
    // Engagement Metrics
    activeUsers: 48,
    engagementRate: "18.5%",
    topSearchTerm: "Q3 Revenue Forecast",
    
    // Performance Metrics
    dataIntegrityScore: 98.7,
    
    // --- NEW MOCK DATA FOR CHARTS ---
    ragTrend: [
        { day: "Mon", latency: 920, hitRate: 85 },
        { day: "Tue", latency: 850, hitRate: 89 },
        { day: "Wed", latency: 780, hitRate: 91 },
        { day: "Thu", latency: 810, hitRate: 88 },
        { day: "Fri", latency: 750, hitRate: 93 },
    ],
    queryTypeDistribution: [
        { type: "AI Answer", count: 85, color: "bg-indigo-500", hoverColor: "bg-indigo-400" },
        { type: "Keyword Match", count: 45, color: "bg-cyan-500", hoverColor: "bg-cyan-400" },
        { type: "Source Locate", count: 26, color: "bg-amber-500", hoverColor: "bg-amber-400" },
    ],
    // --- END NEW MOCK DATA ---
    
    // Expanded File Types Distribution
    topFileTypes: [
      { type: "Documents (.pdf, .doc)", count: 423, percentage: 34, color: "bg-indigo-500", dotColor: "#6366f1" },
      { type: "Images (.jpg, .png)", count: 312, percentage: 25, color: "bg-cyan-500", dotColor: "#06b6d4" },
      { type: "Spreadsheets (.xlsx)", count: 289, percentage: 23, color: "bg-purple-500", dotColor: "#a855f7" },
      { type: "Presentations (.pptx)", count: 134, percentage: 11, color: "bg-amber-500", dotColor: "#f59e0b" },
      { type: "Videos (.mp4, .mov)", count: 89, percentage: 7, color: "bg-green-500", dotColor: "#10b981" },
    ],
    
    // Expanded Activity Data
    activityData: [
      { date: "2024-01-15", files: 45, searches: 23, notes: 3, tasks: 5 },
      { date: "2024-01-14", files: 38, searches: 19, notes: 5, tasks: 8 },
      { date: "2024-01-13", files: 52, searches: 31, notes: 2, tasks: 4 },
    ],
    
    fileHealthScore: 82, 
  }

  // New mock recent activity with a more "interactive" feel and varying status
  const mockRecentActivity = [
    { time: "2 min ago", action: "Indexed", file: "Project Brief.pdf", status: "Complete", actionColor: "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400" },
    { time: "5 min ago", action: "Answered", file: "financial reports (AI)", status: "Complete", actionColor: "bg-fuchsia-100 dark:bg-fuchsia-900/30 text-fuchsia-700 dark:text-fuchsia-400" },
    { time: "12 min ago", action: "Uploaded", file: "Q1_Strategy.pptx", status: "Complete", actionColor: "bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400" },
    { time: "18 min ago", action: "Failed", file: "Backup_2024.zip", status: "Error", actionColor: "bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400" },
    { time: "25 min ago", action: "Generated", file: "meeting notes summary (AI)", status: "Complete", actionColor: "bg-fuchsia-100 dark:bg-fuchsia-900/30 text-fuchsia-700 dark:text-fuchsia-400" },
    { time: "32 min ago", action: "Processing", file: "Client_Call.mp3", status: "Pending", actionColor: "bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400" },
  ]

  const timeRanges = [
    { value: "24h", label: "24 Hours" },
    { value: "7d", label: "7 Days" },
    { value: "30d", label: "30 Days" },
    { value: "90d", label: "90 Days" },
  ]
  
  // Helper to determine status color/text
  const getStatusDisplay = (status) => {
    switch (status) {
      case "Complete":
        return <span className="text-green-600 dark:text-green-400 text-xs font-medium">✓ Complete</span>;
      case "Error":
        return <span className="text-red-600 dark:text-red-400 text-xs font-medium">✗ Error</span>;
      case "Pending":
        return <span className="text-amber-600 dark:text-amber-400 text-xs font-medium">... Pending</span>;
      default:
        return <span className="text-gray-600 dark:text-gray-400 text-xs font-medium">{status}</span>;
    }
  }

  // Dynamic color for file health score background
  const getHealthColor = (score) => {
    if (score >= 90) return "bg-green-500";
    if (score >= 70) return "bg-amber-500";
    return "bg-red-500";
  }
  
  // --- UPDATED MOCK CHART COMPONENTS ---
  
  // Chart 1: RAG Performance Trend (New Recharts Area/Line Chart)
  const RAGPerformanceTrendChart = () => (
    // Increased padding, added hover/transition effects
    <div className="bg-white dark:bg-zinc-800 rounded-3xl shadow-2xl p-8 transition-all duration-300 hover:shadow-indigo-500/20 dark:hover:shadow-indigo-500/10 hover:scale-[1.01]">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-900 dark:text-stone-50">RAG Performance Trend, bro!</h2>
        <TrendingUp className="w-6 h-6 text-fuchsia-500" />
      </div>
      
      {/* Responsive Chart Area */}
      <div className="h-56 w-full text-xs font-semibold">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={analytics.ragTrend}
            margin={{ top: 10, right: 30, left: 20, bottom: 5 }}
          >
            <defs>
              {/* Gradient for Latency Area - Power BI style! */}
              <linearGradient id="colorLatency" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#6366f1" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" className="dark:stroke-zinc-700"/>
            
            <XAxis dataKey="day" className="text-xs font-semibold text-gray-500 dark:text-gray-400"/>
            
            {/* Left Y-Axis for Latency */}
            <YAxis 
                yAxisId="left" 
                orientation="left" 
                stroke="#6366f1" 
                domain={['dataMin - 50', 'dataMax + 50']} // Dynamic range, bro
                tickFormatter={(value) => `${value}ms`}
                className="text-xs font-semibold"
            />
            
            {/* Right Y-Axis for Hit Rate */}
            <YAxis 
                yAxisId="right" 
                orientation="right" 
                stroke="#06b6d4" 
                domain={[80, 100]} // Static range for %
                tickFormatter={(value) => `${value}%`}
                className="text-xs font-semibold"
            />
            
            {/* Interactive Tooltip, like you asked! */}
            <Tooltip content={<CustomTooltip />} />
            
            <Legend wrapperStyle={{fontSize: '12px', paddingTop: '10px'}}/>
            
            {/* Latency Area Chart (Uses Gradient) */}
            <Area 
                yAxisId="left" 
                type="monotone" 
                dataKey="latency" 
                name="Query Latency (ms)" 
                stroke="#6366f1" 
                fillOpacity={1} 
                fill="url(#colorLatency)" 
                strokeWidth={3}
                dot={{ r: 5, strokeWidth: 2 }}
                activeDot={{ r: 8 }}
            />
            
            {/* Hit Rate Line Chart */}
            <Line 
                yAxisId="right" 
                type="monotone" 
                dataKey="hitRate" 
                name="Retrieval Hit Rate (%)" 
                stroke="#06b6d4" 
                strokeWidth={3} 
                dot={{ r: 5, strokeWidth: 2 }} 
                activeDot={{ r: 8 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Note on latency being inverted is no longer needed since we use a standard Y-axis. */}
      <p className="text-xs text-gray-500 dark:text-gray-400 mt-4 pt-4 border-t border-gray-100 dark:border-zinc-700">
        Latency and Hit Rate trends over the selected period. Lower latency is better!
      </p>
    </div>
  );

  // Chart 2: Daily Activity Bar Chart Mock
  const DailyActivityBarChart = () => {
    const maxFiles = Math.max(...analytics.activityData.map(d => d.files));
    const maxSearches = Math.max(...analytics.activityData.map(d => d.searches));
    const maxValue = Math.max(maxFiles, maxSearches) * 1.1; // 10% padding
      
    return (
      <div className="bg-white dark:bg-zinc-800 rounded-3xl shadow-2xl p-8 transition-all duration-300 hover:shadow-purple-500/20 dark:hover:shadow-purple-500/10 hover:scale-[1.01]">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900 dark:text-stone-50">Indexing & Search Activity</h2>
          <BarChart3 className="w-6 h-6 text-purple-500" />
        </div>

        {/* Mock Chart Area */}
        <div className="h-56 relative">
            <div className="absolute inset-0 border-l border-b border-gray-200 dark:border-zinc-700">
                {/* Y-Axis scale - Mock numbers */}
                <div className="absolute -left-10 top-0 text-xs text-gray-500 dark:text-gray-400 font-medium rotate-[-90deg] translate-y-1/2">Volume</div>
            </div>
            
            <div className="flex h-full justify-around items-end space-x-6 px-2">
                {analytics.activityData.map((d, i) => (
                    <div key={i} className="flex-1 h-full flex flex-col justify-end items-center relative group">
                        {/* Bars Container */}
                        <div className="flex h-full w-full justify-center space-x-1.5 items-end">
                            {/* Files Bar */}
                            <div 
                                className="w-4 bg-indigo-500 rounded-t-sm transition-all duration-500 hover:bg-indigo-400 shadow-md hover:shadow-lg z-10 hover:scale-y-[1.05] origin-bottom cursor-pointer" 
                                style={{ height: `${(d.files / maxValue) * 100}%` }}
                                title={`Files Indexed: ${d.files}`}
                            />
                            {/* Searches Bar */}
                            <div 
                                className="w-4 bg-cyan-500 rounded-t-sm transition-all duration-500 hover:bg-cyan-400 shadow-md hover:shadow-lg z-10 hover:scale-y-[1.05] origin-bottom cursor-pointer" 
                                style={{ height: `${(d.searches / maxValue) * 100}%` }}
                                title={`Searches: ${d.searches}`}
                            />
                        </div>
                        {/* X-Axis Label */}
                        <span className="absolute -bottom-6 text-sm text-gray-500 dark:text-gray-400 font-medium">
                            {new Date(d.date).toLocaleDateString("en-US", { day: "numeric", month: "short" })}
                        </span>
                    </div>
                ))}
            </div>
        </div>

        {/* Legend */}
        <div className="flex justify-center space-x-8 mt-6 pt-4 border-t border-gray-100 dark:border-zinc-700">
            <div className="flex items-center space-x-2 transition-all duration-200 hover:scale-105 cursor-default">
                <div className="w-3 h-3 bg-indigo-500 rounded-full shadow-md" />
                <span className="text-sm text-gray-700 dark:text-gray-300 font-medium">Files Indexed</span>
            </div>
            <div className="flex items-center space-x-2 transition-all duration-200 hover:scale-105 cursor-default">
                <div className="w-3 h-3 bg-cyan-500 rounded-full shadow-md" />
                <span className="text-sm text-gray-700 dark:text-gray-300 font-medium">Searches</span>
            </div>
        </div>
      </div>
    );
  };
  
  // Chart 3: File Type Distribution (Redesigned Donut Chart)
  const FileTypeDonutChart = () => (
    <div className="bg-white dark:bg-zinc-800 rounded-3xl shadow-2xl p-8 transition-all duration-300 hover:shadow-amber-500/20 dark:hover:shadow-amber-500/10 hover:scale-[1.01] group">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-900 dark:text-stone-50">File Type Distribution</h2>
        <PieChart className="w-6 h-6 text-amber-500" />
      </div>
      
      <div className="flex justify-between items-center h-56">
        {/* Mock Donut Chart */}
        <div className="relative w-40 h-40 flex-shrink-0 transition-all duration-500 group-hover:scale-105">
          <svg viewBox="0 0 36 36" className="w-full h-full transform -rotate-90">
            {/* Background circle */}
            <circle cx="18" cy="18" r="15.91549430918954" fill="transparent" stroke="#e5e7eb" strokeWidth="4" className="dark:stroke-zinc-700" />
            
            {/* Document Segment (34) */}
            <circle cx="18" cy="18" r="15.91549430918954" fill="transparent" stroke="#6366f1" strokeWidth="4" strokeDasharray="34 66" strokeDashoffset="0" className="hover:opacity-80 transition-opacity duration-300 cursor-pointer" title="Documents: 34%" />
            
            {/* Images Segment (25) - Starts at 34 */}
            <circle cx="18" cy="18" r="15.91549430918954" fill="transparent" stroke="#06b6d4" strokeWidth="4" strokeDasharray="25 75" strokeDashoffset="-34" className="hover:opacity-80 transition-opacity duration-300 cursor-pointer" title="Images: 25%" />
            
            {/* Spreadsheets Segment (23) - Starts at 59 */}
            <circle cx="18" cy="18" r="15.91549430918954" fill="transparent" stroke="#a855f7" strokeWidth="4" strokeDasharray="23 77" strokeDashoffset="-59" className="hover:opacity-80 transition-opacity duration-300 cursor-pointer" title="Spreadsheets: 23%" />

            {/* The rest (Presentations + Videos) starts at 82 */}
            <circle cx="18" cy="18" r="15.91549430918954" fill="transparent" stroke="#f59e0b" strokeWidth="4" strokeDasharray="18 82" strokeDashoffset="-82" className="hover:opacity-80 transition-opacity duration-300 cursor-pointer" title="Other: 18%" />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-3xl font-extrabold text-gray-900 dark:text-stone-50">
              {analytics.totalFiles.toLocaleString()}
            </span>
            <span className="text-xs text-gray-500 dark:text-gray-400 mt-1 font-medium">Total Files</span>
          </div>
        </div>

        {/* Legend */}
        <div className="space-y-3 w-1/2">
          {analytics.topFileTypes.slice(0, 4).map((fileType, index) => (
            <div key={index} className="flex items-center justify-between p-1.5 rounded-lg transition-all duration-200 hover:bg-gray-100 dark:hover:bg-zinc-700 cursor-default">
              <div className="flex items-center space-x-2">
                <div className={`w-3 h-3 rounded-full ${fileType.color} shadow-sm`} />
                <span className="text-sm text-gray-700 dark:text-gray-300 font-medium">{fileType.type.split(' ')[0]}</span>
              </div>
              <span className="text-sm font-extrabold w-10 text-right text-gray-900 dark:text-stone-50">{fileType.percentage}%</span>
            </div>
          ))}
          {/* Group remaining as 'Other' */}
          <div className="flex items-center justify-between border-t border-gray-100 dark:border-zinc-700 pt-3 mt-3 transition-all duration-200 hover:bg-gray-100 dark:hover:bg-zinc-700 rounded-lg p-1.5 cursor-default">
            <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-gray-400 rounded-full shadow-sm" />
                <span className="text-sm text-gray-700 dark:text-gray-300 font-medium">Other</span>
            </div>
            <span className="text-sm font-extrabold w-10 text-right text-gray-500">{100 - analytics.topFileTypes.slice(0, 4).reduce((sum, item) => sum + item.percentage, 0)}%</span>
          </div>
        </div>
      </div>
    </div>
  );
  
  // Chart 4: Query Type Distribution (Horizontal Bar Chart Mock)
  const QueryTypeBarChart = () => {
    const totalQueries = analytics.queryTypeDistribution.reduce((sum, item) => sum + item.count, 0);
    const maxCount = Math.max(...analytics.queryTypeDistribution.map(d => d.count));

    return (
      <div className="bg-white dark:bg-zinc-800 rounded-3xl shadow-2xl p-8 transition-all duration-300 hover:shadow-green-500/20 dark:hover:shadow-green-500/10 hover:scale-[1.01]">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900 dark:text-stone-50">Query Type Distribution</h2>
          <MessageSquare className="w-6 h-6 text-green-500" />
        </div>
        
        <div className="space-y-6 h-56 flex flex-col justify-center">
          {analytics.queryTypeDistribution.map((item, index) => {
            const percentage = ((item.count / totalQueries) * 100).toFixed(0);
            const barWidth = (item.count / maxCount) * 100;
            return (
              <div key={index} className="space-y-1 group">
                <div className="flex justify-between items-center text-base">
                  <span className="font-medium text-gray-700 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-stone-50 transition-colors">{item.type}</span>
                  <span className="font-extrabold text-gray-900 dark:text-stone-50">{item.count} ({percentage}%)</span>
                </div>
                <div className="w-full bg-gray-100 dark:bg-zinc-700 rounded-full h-4 transition-all duration-300 group-hover:shadow-xl group-hover:shadow-gray-500/10 dark:group-hover:shadow-none">
                  <div 
                    className={`${item.color} h-4 rounded-full transition-all duration-700 group-hover:${item.hoverColor} cursor-pointer`} 
                    style={{ width: `${barWidth}%` }} 
                    title={`${item.count} ${item.type} Queries`}
                  />
                </div>
              </div>
            );
          })}
        </div>
        
        <div className="text-sm font-medium text-gray-500 dark:text-gray-400 pt-6 border-t border-gray-100 dark:border-zinc-700">
            Total Analyzed Queries: <span className="font-bold text-gray-700 dark:text-gray-300">{totalQueries}</span>
        </div>
      </div>
    );
  };
  
  // Chart 5: RAG Health Status (Gauge - Enhanced)
  const RAGHealthStatusGauge = () => (
    <div className="bg-gradient-to-br from-fuchsia-600 to-indigo-700 rounded-3xl shadow-2xl p-8 text-white flex flex-col justify-between transition-all duration-300 hover:scale-[1.01] hover:shadow-2xl hover:shadow-fuchsia-500/30 dark:hover:shadow-fuchsia-500/20">
      <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold">AI Health Status</h2>
          <Brain className="w-7 h-7 text-amber-300" />
      </div>
      
      <div className="flex flex-col items-center justify-center my-6 py-2">
          <div className={`w-36 h-36 rounded-full flex flex-col items-center justify-center border-4 border-white shadow-2xl transition-all duration-500 ${getHealthColor(analytics.fileHealthScore)}`}>
              <span className="text-6xl font-extrabold drop-shadow-lg">{analytics.fileHealthScore}</span>
              <span className="text-xs font-semibold mt-1">Index Score</span>
          </div>
          <p className="text-sm font-medium mt-4">Overall Context Quality</p>
          <div className="w-full bg-white/20 rounded-full h-3 mt-4">
              <div 
                  className={`h-3 rounded-full ${getHealthColor(analytics.retrievalHitRate)} transition-all duration-700`} 
                  style={{ width: `${analytics.retrievalHitRate}%` }} 
              />
          </div>
          <p className="text-xs font-semibold mt-1 opacity-90">Retrieval Hit Rate: {analytics.retrievalHitRate}%</p>
      </div>
      
      <div className="text-xs opacity-90 flex justify-between pt-2 border-t border-white/30">
          <span>Latency: {analytics.queryLatency}</span>
          <span className="font-bold text-amber-200">Status: OPTIMAL</span>
      </div>
    </div>
  );
  
  // Chart 6: Indexing Details (Enhanced with clearer data points)
  const IndexingDetailTile = () => (
    <div className="bg-white dark:bg-zinc-800 rounded-3xl shadow-2xl p-8 transition-all duration-300 hover:shadow-red-500/20 dark:hover:shadow-red-500/10 hover:scale-[1.01]">
        <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900 dark:text-stone-50">Indexing Details</h2>
            <Database className="w-6 h-6 text-red-500" />
        </div>
        <div className="space-y-4 pt-2">
            <div className="p-4 bg-gray-50 dark:bg-zinc-700/50 rounded-xl hover:bg-gray-100 dark:hover:bg-zinc-700 transition-colors cursor-default">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Avg File Size</p>
                <p className="text-3xl font-extrabold text-gray-900 dark:text-stone-50">{analytics.avgFileSize}</p>
            </div>
            <div className="p-4 bg-gray-50 dark:bg-zinc-700/50 rounded-xl hover:bg-gray-100 dark:hover:bg-zinc-700 transition-colors cursor-default">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Processing Threads</p>
                <p className="text-3xl font-extrabold text-gray-900 dark:text-stone-50">12 / 16</p>
            </div>
            <div className="p-4 bg-gray-50 dark:bg-zinc-700/50 rounded-xl hover:bg-gray-100 dark:hover:bg-zinc-700 transition-colors cursor-default">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Next Full Re-Index</p>
                <p className="text-xl font-extrabold text-gray-900 dark:text-stone-50">Sunday @ 02:00</p>
            </div>
        </div>
    </div>
  );
  
  // --- END UPDATED MOCK CHART COMPONENTS ---


  return (
    <div className="space-y-10 p-4 sm:p-8 min-h-screen text-gray-900 dark:text-stone-50">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between max-w-7xl mx-auto pt-4">
        <div>
          <h1 className="text-4xl font-extrabold text-gray-900 dark:text-stone-50">RAG Engine Dashboard</h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 mt-2">Monitor the **real-time performance** and **data health** of your AI-powered file search system.</p>
        </div>
        <div className="flex items-center space-x-3 mt-4 sm:mt-0 flex-shrink-0">
          <select 
            value={timeRange} 
            onChange={(e) => setTimeRange(e.target.value)} 
            className="px-4 py-2 text-sm bg-white dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 rounded-xl hover:bg-gray-100 dark:hover:bg-zinc-700 transition-colors shadow-md focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-cyan-400"
          >
            {timeRanges.map((range) => (
              <option key={range.value} value={range.value}>
                {range.label}
              </option>
            ))}
          </select>
          <button className="flex items-center space-x-2 px-6 py-2.5 bg-indigo-600 text-white hover:bg-indigo-700 rounded-xl transition-colors shadow-lg shadow-indigo-500/30 hover:shadow-xl">
            <Filter className="w-5 h-5 text-white" />
            <span className="text-white font-semibold text-base">Filter Data</span>
          </button>
        </div>
      </div>

      {/* RAG Engine Performance Metrics */}
      <h2 className="text-2xl font-bold text-gray-900 dark:text-stone-50 max-w-7xl mx-auto pt-4 border-t border-gray-100 dark:border-zinc-700">AI Performance Metrics</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 max-w-7xl mx-auto">
        
        {/* Retrieval Hit Rate */}
        <div className="bg-white dark:bg-zinc-800 rounded-3xl shadow-xl p-6 transition-all duration-300 hover:scale-[1.03] hover:shadow-fuchsia-500/20 border-t-4 border-fuchsia-500 cursor-default">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Retrieval Hit Rate</p>
              <p className="text-3xl font-extrabold text-gray-900 dark:text-stone-50">{analytics.retrievalHitRate}%</p>
            </div>
            <Target className="w-8 h-8 p-1 rounded-full bg-fuchsia-100 text-fuchsia-600 dark:bg-fuchsia-900/30 dark:text-fuchsia-400" />
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-3">Relevant files found</p>
          <div className="mt-2 flex items-center text-sm text-green-600 dark:text-green-400">
            <TrendingUp className="w-4 h-4 mr-1" />
            <span className="font-semibold">+1.5% WoW</span>
          </div>
        </div>

        {/* Query Latency */}
        <div className="bg-white dark:bg-zinc-800 rounded-3xl shadow-xl p-6 transition-all duration-300 hover:scale-[1.03] hover:shadow-orange-500/20 border-t-4 border-orange-500 cursor-default">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Query Latency (Avg)</p>
              <p className="text-3xl font-extrabold text-gray-900 dark:text-stone-50">{analytics.queryLatency}</p>
            </div>
            <Clock className="w-8 h-8 p-1 rounded-full bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400" />
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-3">Time for AI Answer</p>
          <div className="mt-2 flex items-center text-sm text-red-600 dark:text-red-400">
            <TrendingUp className="w-4 h-4 mr-1 rotate-180" />
            <span className="font-semibold">+50ms, action needed</span>
          </div>
        </div>
        
        {/* Answer Quality Score */}
        <div className="bg-white dark:bg-zinc-800 rounded-3xl shadow-xl p-6 transition-all duration-300 hover:scale-[1.03] hover:shadow-yellow-500/20 border-t-4 border-yellow-500 cursor-default">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Answer Quality</p>
              <p className="text-3xl font-extrabold text-gray-900 dark:text-stone-50">{analytics.answerQualityScore} <span className="text-xl text-gray-400">/ 5.0</span></p>
            </div>
            <Lightbulb className="w-8 h-8 p-1 rounded-full bg-yellow-100 text-yellow-600 dark:bg-yellow-900/30 dark:text-yellow-400" />
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-3">Average user rating</p>
          <div className="mt-2 flex items-center text-sm text-green-600 dark:text-green-400">
            <TrendingUp className="w-4 h-4 mr-1" />
            <span className="font-semibold">+0.1 from last week</span>
          </div>
        </div>
        
        {/* Context Token Count */}
        <div className="bg-white dark:bg-zinc-800 rounded-3xl shadow-xl p-6 transition-all duration-300 hover:scale-[1.03] hover:shadow-red-500/20 border-t-4 border-red-500 hidden lg:block cursor-default">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Tokens Processed</p>
              <p className="text-3xl font-extrabold text-gray-900 dark:text-stone-50">{Math.round(analytics.contextTokenCount / 1000)}k</p>
            </div>
            <Brain className="w-8 h-8 p-1 rounded-full bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400" />
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-3">Total LLM context used</p>
          <div className="mt-2 flex items-center text-sm text-blue-600 dark:text-blue-400">
            <MessageSquare className="w-4 h-4 mr-1" />
            <span className="font-semibold">Context Window Usage</span>
          </div>
        </div>
        
        {/* Top Search Term */}
        <div className="bg-white dark:bg-zinc-800 rounded-3xl shadow-xl p-6 transition-all duration-300 hover:scale-[1.03] hover:shadow-lime-500/20 border-t-4 border-lime-500 hidden lg:block cursor-default">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Top Search Term</p>
              <p className="text-xl font-extrabold text-gray-900 dark:text-stone-50 mt-1 truncate">{analytics.topSearchTerm}</p>
            </div>
            <Activity className="w-8 h-8 p-1 rounded-full bg-lime-100 text-lime-600 dark:bg-lime-900/30 dark:text-lime-400" />
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-3">Driven by AI queries</p>
          <div className="mt-2 flex items-center text-sm text-purple-600 dark:text-purple-400">
            <span className="font-semibold">Action: Create new note</span>
          </div>
        </div>
        
      </div>

      {/* Charts Section - 2x3 grid with new visuals */}
      <h2 className="text-2xl font-bold text-gray-900 dark:text-stone-50 max-w-7xl mx-auto pt-6 border-t border-gray-100 dark:border-zinc-700">Visual Analytics & Data Distribution</h2>
      <div className="grid lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
        
        {/* Row 1, Col 1: RAG Performance Trend (New Recharts Area/Line Chart) */}
        <RAGPerformanceTrendChart />
        
        {/* Row 1, Col 2: Daily Activity Bar Chart (New Bar Chart) */}
        <DailyActivityBarChart />
        
        {/* Row 1, Col 3: RAG Health Status (Gauge - Enhanced) */}
        <RAGHealthStatusGauge />

        {/* Row 2, Col 1: File Type Distribution (Redesigned Donut Chart) */}
        <FileTypeDonutChart />
        
        {/* Row 2, Col 2: Query Type Distribution (New Horizontal Bar Chart) */}
        <QueryTypeBarChart />
        
        {/* Row 2, Col 3: Indexing Details (Enhanced Tile) */}
        <IndexingDetailTile />
      </div>


      {/* Recent Activity Table */}
      <div className="bg-white dark:bg-zinc-800 rounded-3xl shadow-2xl p-8 max-w-7xl mx-auto">
        <h2 className="text-xl font-bold text-gray-900 dark:text-stone-50 mb-6">Recent Activity Timeline</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200 dark:border-zinc-700 bg-gray-50 dark:bg-zinc-700/50">
                <th className="text-left py-4 px-4 font-semibold text-gray-700 dark:text-gray-300">Time</th>
                <th className="text-left py-4 px-4 font-semibold text-gray-700 dark:text-gray-300">Action Type</th>
                <th className="text-left py-4 px-4 font-semibold text-gray-700 dark:text-gray-300">File/Context</th>
                <th className="text-left py-4 px-4 font-semibold text-gray-700 dark:text-gray-300">Status</th>
              </tr>
            </thead>
            <tbody>
              {mockRecentActivity.map((activity, index) => (
                <tr
                  key={index}
                  className="border-b border-gray-100 dark:border-zinc-700 hover:bg-indigo-50/50 dark:hover:bg-zinc-700 transition-colors cursor-default"
                >
                  <td className="py-4 px-4 text-gray-600 dark:text-gray-400">{activity.time}</td>
                  <td className="py-4 px-4">
                    <span className={`px-4 py-1.5 rounded-full text-xs font-bold shadow-md ${activity.actionColor} transition-all duration-200 hover:scale-105`}>
                      {activity.action}
                    </span>
                  </td>
                  <td className="py-4 px-4 font-semibold text-gray-900 dark:text-stone-50">{activity.file}</td>
                  <td className="py-4 px-4">
                    {getStatusDisplay(activity.status)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}