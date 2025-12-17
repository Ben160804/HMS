import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import { TrendingUp, Users, DollarSign, Star } from 'lucide-react';
import './AdminReports.css';

const AdminReports: React.FC = () => {
  const revenueData = [
    { month: 'Jan', revenue: 65, occupancy: 70 },
    { month: 'Feb', revenue: 72, occupancy: 75 },
    { month: 'Mar', revenue: 80, occupancy: 82 },
    { month: 'Apr', revenue: 82, occupancy: 85 },
    { month: 'May', revenue: 75, occupancy: 80 },
    { month: 'Jun', revenue: 88, occupancy: 90 },
  ];

  const roomTypeData = [
    { name: 'Deluxe King Suite', value: 35, color: '#0ea5e9' },
    { name: 'Executive Double', value: 45, color: '#10b981' },
    { name: 'Compact Single', value: 20, color: '#f59e0b' },
  ];

  const serviceData = [
    { name: 'Dining', revenue: 12000 },
    { name: 'Spa', revenue: 8500 },
    { name: 'Transportation', revenue: 3200 },
    { name: 'Other', revenue: 1800 },
  ];

  const metrics = [
    { title: 'Total Revenue', value: '$82,450', change: '+12%', icon: <DollarSign size={24} />, color: 'green' },
    { title: 'Occupancy Rate', value: '85%', change: '+5%', icon: <Users size={24} />, color: 'blue' },
    { title: 'Average Rating', value: '4.8', change: '+0.2', icon: <Star size={24} />, color: 'purple' },
    { title: 'Guest Satisfaction', value: '94%', change: '+3%', icon: <TrendingUp size={24} />, color: 'orange' },
  ];

  return (
    <div className="admin-reports">
      <div className="reports-header">
        <h1 className="reports-title">Reports & Analytics</h1>
        <p className="reports-subtitle">
          Comprehensive insights into hotel performance
        </p>
      </div>

      {/* Metrics Cards */}
      <div className="metrics-grid">
        {metrics.map((metric, index) => (
          <div key={index} className={`metric-card ${metric.color}`}>
            <div className="metric-icon">{metric.icon}</div>
            <div className="metric-content">
              <h3 className="metric-title">{metric.title}</h3>
              <p className="metric-value">{metric.value}</p>
              <span className="metric-change">{metric.change}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="charts-section">
        <div className="chart-card">
          <h3 className="chart-title">Revenue & Occupancy Trends</h3>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={400}>
              <LineChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis yAxisId="left" />
                <YAxis yAxisId="right" orientation="right" />
                <Tooltip />
                <Line yAxisId="left" type="monotone" dataKey="revenue" stroke="#0ea5e9" strokeWidth={3} name="Revenue ($k)" />
                <Line yAxisId="right" type="monotone" dataKey="occupancy" stroke="#10b981" strokeWidth={3} name="Occupancy (%)" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="chart-card">
          <h3 className="chart-title">Room Type Distribution</h3>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={400}>
              <PieChart>
                <Pie
                  data={roomTypeData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={120}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {roomTypeData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="charts-section">
        <div className="chart-card">
          <h3 className="chart-title">Service Revenue Breakdown</h3>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={400}>
              <BarChart data={serviceData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip formatter={(value) => [`$${value}`, 'Revenue']} />
                <Bar dataKey="revenue" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="chart-card">
          <h3 className="chart-title">Monthly Performance</h3>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={400}>
              <BarChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip formatter={(value) => [`$${value}k`, 'Revenue']} />
                <Bar dataKey="revenue" fill="#f59e0b" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminReports;
