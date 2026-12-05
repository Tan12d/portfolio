// Minimal types for @tgwf/co2 (the package ships none). Only what CarbonMeter uses.
declare module "@tgwf/co2" {
  export type Rating = "A+" | "A" | "B" | "C" | "D" | "E" | "F";
  export class co2 {
    constructor(options?: { model?: "swd" | "1byte"; version?: 3 | 4; rating?: boolean; results?: "segment" });
    perByte(bytes: number, green?: boolean): number | { total: number; rating: Rating };
  }
}
