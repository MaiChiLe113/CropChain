import React, { useEffect, useRef } from "react";
import * as d3 from "d3";
import { data1, data2 } from "../../Data/WalletData";

export default function Wallet() {
  const svgRef = useRef();

  const margin = { top: 10, right: 30, bottom: 30, left: 50 };
  const width = 460 - margin.left - margin.right;
  const height = 400 - margin.top - margin.bottom;

  useEffect(() => {
    const svg = d3
      .select(svgRef.current)
      .attr("width", width + margin.left + margin.right)
      .attr("height", height + margin.top + margin.bottom)
      .append("g")
      .attr("transform", `translate(${margin.left},${margin.top})`);

    svg.append("g")
      .attr("class", "myXaxis")
      .attr("transform", `translate(0, ${height})`);

    svg.append("g").attr("class", "myYaxis");

    updateChart(data1);
  }, []);

  const updateChart = (data) => {
    if (!Array.isArray(data)) {
      console.error("Invalid data passed to updateChart:", data);
      return;
    }

    const svg = d3.select(svgRef.current).select("g");

    const x = d3
      .scaleLinear()
      .domain([0, d3.max(data, (d) => d.ser1)])
      .range([0, width]);

    svg
      .select(".myXaxis")
      .transition()
      .duration(1000)
      .call(d3.axisBottom(x));

    const y = d3
      .scaleLinear()
      .domain([0, d3.max(data, (d) => d.ser2)])
      .range([height, 0]);

    svg
      .select(".myYaxis")
      .transition()
      .duration(1000)
      .call(d3.axisLeft(y));

    const line = d3
      .line()
      .x((d) => x(d.ser1))
      .y((d) => y(d.ser2));

    const u = svg.selectAll(".lineTest").data([data]);

    u.enter()
      .append("path")
      .attr("class", "lineTest")
      .merge(u)
      .transition()
      .duration(1000)
      .attr("d", line)
      .attr("fill", "none")
      .attr("stroke", "steelblue")
      .attr("stroke-width", 2.5);
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Your Balance</h2>
      <div style={{ marginBottom: 10 }}>
        <button onClick={() => updateChart(data1)}>This week</button>
        <button onClick={() => updateChart(data2)}>Last week</button>
      </div>
      <svg ref={svgRef}></svg>
    </div>
  );
}
