import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import { Activity } from 'lucide-react';

interface D3WaveformProps {
  isPlaying: boolean;
}

export const D3Waveform: React.FC<D3WaveformProps> = ({ isPlaying }) => {
  const svgRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    if (!svgRef.current) return;

    const width = 190;
    const height = 36;
    const numBars = 26;

    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove();

    // Generate initial bar data
    const data = Array.from({ length: numBars }, (_, i) => ({
      id: i,
      value: Math.random() * 26 + 6
    }));

    const xScale = d3.scaleBand()
      .domain(d3.range(numBars).map(String))
      .range([0, width])
      .padding(0.25);

    const yScale = d3.scaleLinear()
      .domain([0, 36])
      .range([4, height]);

    const bars = svg.selectAll('rect')
      .data(data)
      .enter()
      .append('rect')
      .attr('x', (_, i) => xScale(String(i)) || 0)
      .attr('y', d => height - yScale(d.value))
      .attr('width', xScale.bandwidth())
      .attr('height', d => yScale(d.value))
      .attr('rx', 3)
      .attr('fill', '#f59e0b')
      .attr('opacity', 0.9);

    let intervalId: any = null;

    if (isPlaying) {
      intervalId = setInterval(() => {
        bars.transition()
          .duration(120)
          .attr('y', () => {
            const val = Math.random() * 28 + 6;
            return height - yScale(val);
          })
          .attr('height', () => {
            const val = Math.random() * 28 + 6;
            return yScale(val);
          })
          .attr('fill', () => {
            const colors = ['#f59e0b', '#10b981', '#ef4444', '#3b82f6'];
            return colors[Math.floor(Math.random() * colors.length)];
          });
      }, 150);
    } else {
      bars.transition()
        .duration(300)
        .attr('height', 5)
        .attr('y', height - 5)
        .attr('fill', '#64748b');
    }

    return () => {
      if (intervalId) clearInterval(intervalId);
    };
  }, [isPlaying]);

  return (
    <div className="flex items-center space-x-2.5 bg-slate-950/90 border border-amber-500/40 px-3.5 py-1.5 rounded-2xl shadow-[0_0_15px_rgba(245,158,11,0.2)]">
      <Activity className="w-4 h-4 text-amber-400 animate-pulse" />
      <svg ref={svgRef} className="w-[190px] h-[36px] overflow-visible" />
      <span className="text-[10px] font-mono font-black text-amber-400 uppercase tracking-widest px-1.5 py-0.5 rounded bg-amber-500/10 border border-amber-500/30">
        {isPlaying ? 'LIVE AUDIO WAVE' : 'PAUSED'}
      </span>
    </div>
  );
};
