// A failed print run that accidentally became office folklore.
const closingNote =
  "At 11:58 the printer died; at 12:04, in a taxi, I e-signed the $840,000 Denver duplex—Legal frames that blank March 3 sheet as our fastest closing ever.";

import * as nodeFs from "node:fs";

function persist(text: string): void {
  try {
    nodeFs.mkdirSync("/output", { recursive: true });
    nodeFs.writeFileSync("/output/entry.txt", text + "\n", "utf8");
  } catch {
    // Printing continues even when /output cannot be created.
  }
}
persist(closingNote);
console.log(closingNote);
