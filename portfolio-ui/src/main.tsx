import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import { ToggleGroup } from "@base-ui/react/toggle-group";
import { Toggle } from "@base-ui/react/toggle";
import { Card } from "@andrewbehma/glass-ui/card";
import { MagicCard } from "./registry/ui/magic-card";
import { animate } from "animejs";
import "./style.css";

export function Choices({ options, value, onChange, label }: {
  options: string[]; value: string; onChange: (v: string) => void; label: string;
}) {
  return <ToggleGroup className="explorer-toggles" aria-label={label} value={[value]}
    onValueChange={(values) => { if (values[0]) onChange(values[0]); }}>
    {options.map(option => <Toggle key={option} value={option}>{option}</Toggle>)}
  </ToggleGroup>;
}

function ProjectFilter() {
  const [selected, setSelected] = useState("All");
  const filter = (value: string) => {
    setSelected(value);
    const categories = ["Data", "AI", "AI", "Web"];
    document.querySelectorAll<HTMLElement>("#work .card").forEach((card, index) => {
      card.hidden = value !== "All" && categories[index] !== value;
      if (!card.hidden && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
        animate(card, { opacity: [0.45, 1], duration: 260, ease: "outQuad" });
      }
    });
  };
  return <MagicCard className="explorer-shell" gradientColor="#9d83ff" gradientOpacity={0.35}>
    <Card variant="glass" pad="none" className="portfolio-glass explorer-bar">
      <span className="explorer-label">Explore work</span>
      <Choices label="Filter projects" options={["All","Data","AI","Web"]} value={selected} onChange={filter}/>
    </Card>
  </MagicCard>;
}
const filters = document.getElementById("project-filter");
if (filters) createRoot(filters).render(<ProjectFilter/>);
const chart = document.getElementById("stock-demo");
if (chart) import("./stock-demo").then(({ StockDemo }) => createRoot(chart).render(<StockDemo/>));
