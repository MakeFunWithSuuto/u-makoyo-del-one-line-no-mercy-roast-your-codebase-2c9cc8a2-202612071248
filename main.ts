import { mkdirSync, writeFileSync } from "node:fs";

// The roast: empty catch blocks in the one place where silence costs money.
const roast: string =
  "Every catch block in checkout is empty, so you've had zero errors and 3,000 customers who swear they paid.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", roast, "utf8");
