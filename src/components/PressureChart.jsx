// import React from "react";
// import { Line } from "react-chartjs-2";
// import {
//     Chart as ChartJS,
//     LineElement,
//     CategoryScale,
//     LinearScale,
//     PointElement,
//     Title,
//     Tooltip,
//     Legend
// } from "chart.js";

// ChartJS.register(
//     LineElement,
//     CategoryScale,
//     LinearScale,
//     PointElement,
//     Title,
//     Tooltip,
//     Legend
// );

// export default function PressureChart({ data, label }) {
//     const chartData = {
//         labels: data.map((_, idx) => idx + 1),
//         datasets: [
//             {
//                 label,
//                 data,
//                 fill: false,
//                 borderColor: "#2563eb",
//                 backgroundColor: "#2563eb",
//                 tension: 0.3
//             }
//         ]
//     };

//     const options = {
//         responsive: true,
//         plugins: {
//             legend: { position: "top" },
//             title: { display: false }
//         }
//     };

//     return <Line data={chartData} options={options} />;
// }




import React from "react";
import { Line } from "react-chartjs-2";
import {
    Chart as ChartJS,
    LineElement,
    CategoryScale,
    LinearScale,
    PointElement,
    Title,
    Tooltip,
    Legend,
    Filler
} from "chart.js";

ChartJS.register(
    LineElement,
    CategoryScale,
    LinearScale,
    PointElement,
    Title,
    Tooltip,
    Legend,
    Filler
);

export default function PressureChart({ data, label }) {
    const chartData = {
        labels: data.map((_, idx) => idx + 1),
        datasets: [
            {
                label,
                data,
                fill: true,
                borderColor: "#4f46e5",
                backgroundColor: "rgba(79, 70, 229, 0.2)",
                tension: 0.4,
                borderWidth: 3,
                pointBackgroundColor: "#4f46e5",
                pointBorderColor: "#fff",
                pointBorderWidth: 2,
                pointRadius: 4,
                pointHoverRadius: 6,
                pointHoverBackgroundColor: "#4f46e5",
                pointHoverBorderColor: "#fff",
                pointHoverBorderWidth: 2
            }
        ]
    };

    const options = {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
            legend: {
                position: "top",
                labels: {
                    font: {
                        size: 14,
                        family: "'Inter', sans-serif"
                    },
                    usePointStyle: true,
                    padding: 20,
                    color: "#374151"
                }
            },
            tooltip: {
                backgroundColor: "rgba(255, 255, 255, 0.9)",
                titleColor: "#111827",
                bodyColor: "#374151",
                bodyFont: {
                    size: 14,
                    family: "'Inter', sans-serif"
                },
                titleFont: {
                    size: 16,
                    family: "'Inter', sans-serif",
                    weight: "bold"
                },
                padding: 12,
                boxPadding: 6,
                borderColor: "#e5e7eb",
                borderWidth: 1,
                caretSize: 6,
                cornerRadius: 6,
                displayColors: true,
                usePointStyle: true
            }
        },
        scales: {
            y: {
                beginAtZero: false,
                grid: {
                    color: "rgba(209, 213, 219, 0.3)",
                    drawBorder: false
                },
                ticks: {
                    font: {
                        size: 12,
                        family: "'Inter', sans-serif"
                    },
                    color: "#6b7280",
                    padding: 10
                },
                border: {
                    dash: [6, 6]
                }
            },
            x: {
                grid: {
                    display: false,
                    drawBorder: false
                },
                ticks: {
                    font: {
                        size: 12,
                        family: "'Inter', sans-serif"
                    },
                    color: "#6b7280",
                    padding: 10
                },
                border: {
                    display: false
                }
            }
        },
        animation: {
            duration: 2000,
            easing: "easeOutQuart"
        },
        elements: {
            line: {
                borderJoinStyle: "round"
            }
        },
        interaction: {
            mode: "index",
            intersect: false
        }
    };

    return <Line data={chartData} options={options} />;
}