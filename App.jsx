import React, { useMemo, useState } from "react";

// OGthatWorques PRO Toggle Calculator (clean UX, one selection per category)

const packages = [
  { id: "basic", name: "Basic Wash", price: 180 },
  { id: "interior", name: "Interior Detail", price: 240 },
  { id: "full", name: "Full Detail", price: 400 },
  { id: "heavy", name: "Heavy Duty", price: 550 },
];

const conditions = [
  { id: "light", label: "Light", value: 0 },
  { id: "moderate", label: "Moderate", value: 50 },
  { id: "heavy", label: "Heavy", value: 150 },
];

const truckTypes = [
  { id: "daycab", label: "Day Cab", value: 0 },
  { id: "sleeper", label: "Sleeper", value: 75 },
];

const addons = [
  { id: "engine", label: "Engine Bay", value: 75 },
  { id: "degrease", label: "Heavy Degrease", value: 50 },
  { id: "odor", label: "Odor Removal", value: 50 },
];

const timeOptions = [
  { id: "normal", label: "Standard Time", value: 0 },
  { id: "extended", label: "Over 4–5 Hours", value: 75 },
];

function format(val) {
  return `$${val}`;
}

function SelectCard({ active, onClick, title, price }) {
  return (
    <button
      onClick={onClick}
      className={`p-4 rounded-2xl border text-left transition ${
        active ? "border-orange-500 bg-orange-500/10" : "border-gray-700 bg-gray-900"
      }`}
    >
      <div className="font-bold text-lg">{title}</div>
      <div className="text-xl mt-1 font-black">{format(price)}</div>
    </button>
  );
}

export default function OGCalculator() {
  const [pkg, setPkg] = useState("full");
  const [condition, setCondition] = useState("moderate");
  const [truck, setTruck] = useState("sleeper");
  const [time, setTime] = useState("normal");
  const [selectedAddons, setSelectedAddons] = useState([]);

  const base = packages.find(p => p.id === pkg);
  const cond = conditions.find(c => c.id === condition);
  const truckType = truckTypes.find(t => t.id === truck);
  const timeAdj = timeOptions.find(t => t.id === time);

  const addonsTotal = useMemo(() => {
    return addons
      .filter(a => selectedAddons.includes(a.id))
      .reduce((sum, a) => sum + a.value, 0);
  }, [selectedAddons]);

  const total = base.price + cond.value + truckType.value + timeAdj.value + addonsTotal;

  const toggleAddon = (id) => {
    setSelectedAddons(prev =>
      prev.includes(id) ? prev.filter(a => a !== id) : [...prev, id]
    );
  };

  return (
    <div className="min-h-screen bg-black text-white p-6">
      <div className="max-w-xl mx-auto space-y-6">

        <h1 className="text-3xl font-black text-center">
          OGthatWorques Quote Calculator
        </h1>

        {/* TOTAL */}
        <div className="bg-gray-900 rounded-2xl p-6 text-center">
          <div className="text-gray-400">Estimated Total</div>
          <div className="text-4xl font-black">{format(total)}</div>
        </div>

        {/* PACKAGE */}
        <div>
          <h2 className="font-bold mb-2">Service</h2>
          <div className="grid grid-cols-2 gap-3">
            {packages.map(p => (
              <SelectCard
                key={p.id}
                active={pkg === p.id}
                onClick={() => setPkg(p.id)}
                title={p.name}
                price={p.price}
              />
            ))}
          </div>
        </div>

        {/* CONDITION */}
        <div>
          <h2 className="font-bold mb-2">Condition</h2>
          <div className="grid grid-cols-3 gap-3">
            {conditions.map(c => (
              <SelectCard
                key={c.id}
                active={condition === c.id}
                onClick={() => setCondition(c.id)}
                title={c.label}
                price={c.value}
              />
            ))}
          </div>
        </div>

        {/* TRUCK TYPE */}
        <div>
          <h2 className="font-bold mb-2">Truck Type</h2>
          <div className="grid grid-cols-2 gap-3">
            {truckTypes.map(t => (
              <SelectCard
                key={t.id}
                active={truck === t.id}
                onClick={() => setTruck(t.id)}
                title={t.label}
                price={t.value}
              />
            ))}
          </div>
        </div>

        {/* ADDONS */}
        <div>
          <h2 className="font-bold mb-2">Add-Ons</h2>
          <div className="grid grid-cols-2 gap-3">
            {addons.map(a => (
              <button
                key={a.id}
                onClick={() => toggleAddon(a.id)}
                className={`p-4 rounded-2xl border text-left ${
                  selectedAddons.includes(a.id)
                    ? "border-orange-500 bg-orange-500/10"
                    : "border-gray-700 bg-gray-900"
                }`}
              >
                <div className="font-bold">{a.label}</div>
                <div className="text-lg font-black">+{format(a.value)}</div>
              </button>
            ))}
          </div>
        </div>

        {/* TIME */}
        <div>
          <h2 className="font-bold mb-2">Time Adjustment</h2>
          <div className="grid grid-cols-2 gap-3">
            {timeOptions.map(t => (
              <SelectCard
                key={t.id}
                active={time === t.id}
                onClick={() => setTime(t.id)}
                title={t.label}
                price={t.value}
              />
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
