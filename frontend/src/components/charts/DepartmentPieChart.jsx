// // components/charts/DepartmentPieChart.jsx
import React from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';

const DepartmentPieChart = ({ data }) => {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          labelLine={false}
          label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
          outerRadius={100}
          dataKey="employees"
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.color} />
          ))}
        </Pie>
        <Tooltip />
      </PieChart>
    </ResponsiveContainer>
  );
};

export default DepartmentPieChart;


// components/charts/DepartmentPieChart.jsx



// import React from 'react';
// import Chart from 'react-apexcharts';

// const DepartmentPieChart = ({ data }) => {
//   // ApexCharts ke liye options
//   const options = {
//     chart: {
//       type: 'pie',
//       toolbar: {
//         show: true
//       },
//       animations: {
//         enabled: true,
//         easing: 'easeinout',
//         speed: 800,
//         animateGradually: {
//           enabled: true,
//           delay: 150
//         },
//         dynamicAnimation: {
//           enabled: true,
//           speed: 350
//         }
//       }
//     },
//     labels: data.map(item => item.name),
//     colors: data.map(item => item.color),
//     responsive: [{
//       breakpoint: 480,
//       options: {
//         chart: {
//           width: 300
//         },
//         legend: {
//           position: 'bottom'
//         }
//       }
//     }],
//     legend: {
//       position: 'right',
//       offsetY: 0,
//       height: 230,
//       fontSize: '14px',
//       markers: {
//         width: 12,
//         height: 12,
//         radius: 6
//       }
//     },
//     tooltip: {
//       y: {
//         formatter: function(val) {
//           return val + " employees";
//         }
//       }
//     },
//     dataLabels: {
//       enabled: true,
//       formatter: function(val, opts) {
//         return opts.w.globals.labels[opts.seriesIndex] + ": " + val.toFixed(1) + "%";
//       },
//       style: {
//         fontSize: '12px',
//         fontWeight: 'bold',
//         colors: ['#fff']
//       },
//       dropShadow: {
//         enabled: true,
//         top: 1,
//         left: 1,
//         blur: 1,
//         opacity: 0.5
//       }
//     },
//     plotOptions: {
//       pie: {
//         expandOnClick: true,
//         donut: {
//           labels: {
//             show: false
//           }
//         }
//       }
//     },
//     stroke: {
//       width: 2,
//       colors: ['#fff']
//     },
//     states: {
//       hover: {
//         filter: {
//           type: 'darken',
//           value: 0.15
//         }
//       },
//       active: {
//         filter: {
//           type: 'none'
//         }
//       }
//     },
//     title: {
//       text: 'Department Distribution',
//       align: 'center',
//       margin: 10,
//       offsetY: 10,
//       style: {
//         fontSize: '16px',
//         fontWeight: 'bold',
//         color: '#333'
//       }
//     },
//     noData: {
//       text: 'No data available',
//       align: 'center',
//       verticalAlign: 'middle',
//       offsetX: 0,
//       offsetY: 0,
//       style: {
//         color: '#999',
//         fontSize: '14px',
//         fontFamily: 'Arial, sans-serif'
//       }
//     }
//   };

//   // Series data (employees count)
//   const series = data.map(item => item.employees);

//   return (
//     <div className="department-pie-chart">
//       <Chart
//         options={options}
//         series={series}
//         type="pie"
//         height={350}
//         width="100%"
//       />
//     </div>
//   );
// };

// export default DepartmentPieChart;