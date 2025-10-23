import { Box } from '@mui/material';
import React from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';

export default function Chart({ data }) {
  ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend
  );

  const hourList: any = data[0]?.hours?.map(item => {
    const formattedHour = item.key.toString().padStart(2, '0');
    const timeString: string = `${formattedHour}:00`;

    return timeString;
  });

  const datasets = [
    {
      label: data[0]?.music?.name,
      fill: false,
      borderColor: 'rgba(0, 191, 255)',
      backgroundColor: 'rgba(0, 191, 255)',
      borderWidth: 1,
      pointRadius: 2,
      data: data[0]?.hours?.map(item => item.value)
    }
  ];

  if (data[1]) {
    datasets.push({
      label: data[1]?.music?.name,
      fill: false,
      borderColor: 'rgba(84, 255, 159)',
      backgroundColor: 'rgba(84, 255, 159)',
      borderWidth: 1,
      pointRadius: 2,
      data: data[1]?.hours?.map(item => item.value)
    });
  }

  if (data[2]) {
    datasets.push({
      label: data[2]?.music?.name,
      fill: false,
      borderColor: 'rgba(255, 48, 48)',
      backgroundColor: 'rgba(255, 48, 48)',
      borderWidth: 1,
      pointRadius: 2,
      data: data[2]?.hours?.map(item => item.value)
    });
  }

  const dataChart = {
    labels: hourList,
    datasets: datasets
  };

  return (
    <Box style={{ overflow: 'auto' }}>
      <Line
        data={dataChart}
        options={{
          responsive: true,
          maintainAspectRatio: false
        }}
      />
    </Box>
  );
}
