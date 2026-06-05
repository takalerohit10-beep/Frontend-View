import { RadialBarChart, RadialBar, PolarAngleAxis, ResponsiveContainer } from "recharts";

interface RiskGaugeProps {
  score: number;
}

export function RiskGauge({ score }: RiskGaugeProps) {
  let color = "#4A7c59"; // green
  let riskLabel = "Low";
  if (score >= 40 && score < 60) {
    color = "#E27D60"; // amber-ish fallback, sticking to brand palette
    riskLabel = "Medium";
  } else if (score >= 60 && score < 80) {
    color = "#F97316"; // orange
    riskLabel = "High";
  } else if (score >= 80) {
    color = "#EF4444"; // red
    riskLabel = "Critical";
  }

  const data = [
    { name: "Risk", value: score, fill: color }
  ];

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <ResponsiveContainer width="100%" height="100%">
        <RadialBarChart 
          cx="50%" 
          cy="80%" 
          innerRadius="70%" 
          outerRadius="100%" 
          barSize={20} 
          data={data}
          startAngle={180} 
          endAngle={0}
        >
          <PolarAngleAxis type="number" domain={[0, 100]} angleAxisId={0} tick={false} />
          <RadialBar
            minAngle={15}
            background={{ fill: "#f1f5f9" }}
            clockWise={true}
            dataKey="value"
            cornerRadius={10}
          />
        </RadialBarChart>
      </ResponsiveContainer>
      <div className="absolute inset-0 flex flex-col items-center justify-end pb-2">
        <span className="text-4xl font-serif font-bold text-foreground">{score}</span>
        <span className="text-sm text-muted-foreground uppercase tracking-wider">{riskLabel} Risk</span>
      </div>
    </div>
  );
}
