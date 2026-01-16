import React from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

const WorkloadChart = ({ data }) => {
    const grouped = data.reduce((acc, item) => {
        const key = item.assignedTo || "Unassigned";
        acc[key] = (acc[key] || 0) + 1;
        return acc;
    }, {});

    const chartData = Object.entries(grouped).map(([name, count]) => ({ name, count }));

    return (
        <div className="card">
            <h3>Team Workload</h3>
            <ResponsiveContainer width="100%" height={300}>
                <BarChart data={chartData}>
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="count" fill="#8884d8" />
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
};

export default WorkloadChart;
