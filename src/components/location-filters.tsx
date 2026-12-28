"use client";

import { useState } from "react";
import { destinations } from "@/lib/content";

const states = Array.from(new Set(destinations.map((place) => place.state)));

export function LocationFilters({ initialState = "", initialCity = "", stateLabel = "State", statePlaceholder = "Select state" }: { initialState?: string; initialCity?: string; stateLabel?: string; statePlaceholder?: string }) {
  const [state, setState] = useState(states.includes(initialState) ? initialState : "");
  const [city, setCity] = useState(destinations.some((place) => place.state === initialState && place.name === initialCity) ? initialCity : "");
  const cities = destinations.filter((place) => place.state === state);

  return <>
    <label><span>{stateLabel}</span><select name="state" value={state} onChange={(event) => { setState(event.target.value); setCity(""); }}><option value="">{statePlaceholder}</option>{states.map((item) => <option key={item}>{item}</option>)}</select></label>
    <label><span>City</span><select name="city" value={city} disabled={!state} onChange={(event) => setCity(event.target.value)}><option value="">{state ? "Any city" : "Select state first"}</option>{cities.map((place) => <option key={place.slug}>{place.name}</option>)}</select></label>
  </>;
}
