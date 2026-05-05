import React, { useState, useEffect } from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import '../assets/styles/GraphComponent.css';

// Registering all necessary chart elements
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

const GraphComponent = ({ testtime }) => {
  const chartData = {
    labels: testtime.map(item => item.event_date), // event_date as labels
    datasets: [
      {
        label: 'Total Counter',
        data: testtime.map(item => item.total_counter), // total_counter as data
        backgroundColor: 'rgba(75, 192, 192, 0.2)',
        borderColor: 'rgba(196,140,179,1)',
        borderWidth: 2,
        fill: false,  // Ensure it’s not filled (if you want a line chart only)
      },
    ],
  };

  // Options to ensure responsiveness
  const options = {
    responsive: true,  // Ensure the chart resizes with its parent container
    maintainAspectRatio: false,  // Allow the chart to maintain a flexible aspect ratio
  };

  return (
    <div className='graph_container'>
      <Line data={chartData} options={options} />
    </div>
  );
};

export default GraphComponent;
