import type { Env } from "../_lib";
import { proxyCsv } from "./market-data";

// ForCar open data (CC BY 4.0): average US asking prices by make, model and year.
const SOURCE = "https://forcar.org/datasets/used-car-prices-by-model-year.csv";

export const onRequestGet: PagesFunction<Env> = () => proxyCsv(SOURCE, false);
