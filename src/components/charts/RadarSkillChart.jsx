import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip } from 'recharts';
import { useChartTheme } from '../../hooks/useChartTheme.js';

export function RadarSkillChart({ scores, height = 280 }) {
  const { grid, tick, axis, tooltipStyle } = useChartTheme();
  const data = scores.map((s) => ({ dimension: s.dimension, score: s.score, fullMark: 100 }));
  return (
    <ResponsiveContainer width="100%" height={height}>
      <RadarChart data={data}>
        <PolarGrid stroke={grid} />
        <PolarAngleAxis dataKey="dimension" tick={{ fill: tick, fontSize: 11 }} />
        <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fill: axis, fontSize: 9 }} />
        <Radar name="Score" dataKey="score" stroke="#6C3CE0" fill="#6C3CE0" fillOpacity={0.35} />
        <Tooltip contentStyle={tooltipStyle} />
      </RadarChart>
    </ResponsiveContainer>
  );
}
