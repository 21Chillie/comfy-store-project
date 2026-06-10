export type FilterParamsType = {
  search: string;
  category: "all" | "Beds" | "Sofas" | "Chairs" | "Tables" | "Kids";
  company: "all" | "Artifex" | "Luxora" | "Comfora" | "Modenza" | "Homestead";
  order: "a-z" | "z-a" | "high" | "low";
  price: number;
  shipping: boolean;
  page: number;
};
