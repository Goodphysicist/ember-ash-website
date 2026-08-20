export type Coffee = {
  name: string;
  origin: string;
  altitude: string;
  process: string;
  roastLevel: string;
  notes: string;
  price: string;
};

export const coffees: Coffee[] = [
  {
    name: "Yirgacheffe Kochere",
    origin: "Gedeo Zone, Ethiopia",
    altitude: "1,950m",
    process: "Washed",
    roastLevel: "Light",
    notes: "Bergamot, white peach, jasmine",
    price: "$21 / 12oz",
  },
  {
    name: "Huila Reserve",
    origin: "Huila, Colombia",
    altitude: "1,750m",
    process: "Washed",
    roastLevel: "Medium",
    notes: "Brown sugar, red apple, cocoa nib",
    price: "$19 / 12oz",
  },
  {
    name: "Mandheling",
    origin: "North Sumatra, Indonesia",
    altitude: "1,300m",
    process: "Wet-hulled",
    roastLevel: "Medium-Dark",
    notes: "Cedar, dark chocolate, tobacco",
    price: "$20 / 12oz",
  },
];
