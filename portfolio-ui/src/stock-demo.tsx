import React, { useState } from "react";
import { Card } from "@andrewbehma/glass-ui/card";
import { Choices } from "./main";
import { EvilAreaChart } from "./components/evilcharts/charts/recharts-area-chart";
import { TextGenerateEffect } from "./components/ui/text-generate-effect";
import { useReducedMotion } from "motion/react";

const sample = [42,45,43,47,46,49,48,52,50,55,53,57].map((price,index) => ({
  period: `P${index+1}`, price
}));
const config = { price: { label: "Illustrative price", colors: { dark: ["#bdaeff"], light: ["#7659cf"] } } };

export function StockDemo() {
  const reducedMotion = useReducedMotion();
  const [range,setRange] = useState("12 periods");
  const data = range === "6 periods" ? sample.slice(-6) : sample;
  return <Card variant="glass" pad="none" className="portfolio-glass chart-panel dark">
    <p className="kicker">Interactive chart · sample data</p>
    <h2>{reducedMotion ? "Price movement preview" : <TextGenerateEffect words="Price movement preview" filter={false} duration={0.3}/>}</h2>
    <p>Illustrative values for exploring the chart interface. These are not market prices.</p>
    <Choices label="Chart range" options={["6 periods","12 periods"]} value={range} onChange={setRange}/>
    <div className="chart-frame" role="img" aria-label={`Illustrative prices over ${range}, rising from ${data[0].price} to ${data[data.length-1].price}`}>
      <EvilAreaChart config={config} data={data} curveType="monotone" animationType={reducedMotion ? "none" : "left-to-right"}>
        <EvilAreaChart.Grid stroke="#44435c"/>
        <EvilAreaChart.XAxis dataKey="period"/>
        <EvilAreaChart.YAxis width={32}/>
        <EvilAreaChart.Area dataKey="price" variant="gradient" strokeWidth={2}/>
        <EvilAreaChart.Tooltip/>
      </EvilAreaChart>
    </div>
  </Card>;
}
