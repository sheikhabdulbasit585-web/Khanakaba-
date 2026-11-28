import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';

interface D3WaveformProps {
  isPlaying: boolean;
}

export const D3Waveform: React.FC<D3WaveformProps> = ({ isPlaying }) => {
  const svgRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    if (!svgRef.current) return;

    const width = 180;
    const height = 36;
    const numBars = 24;
    const barWidth = 4;
    const gap = 3.5;

    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove();

    // Generate initial bar data
    const data = Array.from({ length: numBars }, (_, i) => ({
      id: i,
      value: Math.random() * 24 + 6
    }));

    const xScale = d3.scaleBand()
      .domain(d3.range(numBars).map(String))
      .range([0, width])
      .padding(0.2);

    const yScale = d3.scaleLinear()
      .domain([0, 35])
      .range([4, height]);

    const bars = svg.selectAll('rect')
      .data(data)
      .enter()
      .append('rect')
      .attr('x', (_, i) => xScale(String(i)) || 0)
      .attr('y', d => height - yScale(d.value))
      .attr('width', xScale.bandwidth())
      .attr('height', d => yScale(d.value))
      .attr('rx', 2)
      .attr('fill', '#f59e0b') // amber-500
      .attr('opacity', 0.85);

    let intervalId: any = null;

    if (isPlaying) {
      intervalId = setInterval(() => {
        bars.transition()
          .duration(150)
          .attr('y', () => {
            const val = Math.random() * 26 + 6;
            return height - yScale(val);
          })
          .attr('height', () => {
            const val = Math.random() * 26 + 6;
            return yScale(val);
          })
          .attr('fill', Math.random() > 0.5 ? '#f59e0b' : '#10b981'); // amber or emerald
      }, 180);
    } else {
      bars.transition()
        .duration(300)
        .attr('height', 6)
        .attr('y', height - 6)
        .attr('fill', '#64748b'); // slate-500
    }

    return () => {
      if (intervalId) clearInterval(intervalId);
    };
  }, [isPlaying]);

  return (
    <div className="flex items-center space-x-2 bg-slate-950/80 border border-amber-500/30 px-3 py-1.5 rounded-xl shadow-inner">
      <svg ref={svgRef} className="w-[180px] h-[36px] overflow-visible" />
      <span className="text-[10px] font-mono font-bold text-amber-400">
        {isPlaying ? 'LIVE D3' : 'PAUSED'}
      </span>
    </div>
  );
};
