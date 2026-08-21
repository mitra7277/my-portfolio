// Generates a minimal valid placeholder resume.pdf in public/
import { writeFileSync, mkdirSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const outPath = join(__dirname, "..", "public", "resume.pdf");

const objects = [];
objects[1] = "<< /Type /Catalog /Pages 2 0 R >>";
objects[2] = "<< /Type /Pages /Kids [3 0 R] /Count 1 >>";
objects[3] =
  "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>";
objects[4] =
  "<< /Length 116 >>\nstream\nBT /F1 20 Tf 72 720 Td (Your Name - Resume) Tj\n0 -30 Td (Replace this file with your actual resume.pdf) Tj\n0 -30 Td (in the public/ folder.) Tj\nET\nendstream";
objects[5] = "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>";

let pdf = "%PDF-1.4\n";
const offsets = [0];

for (let i = 1; i <= 5; i++) {
  offsets[i] = pdf.length;
  pdf += i + " 0 obj\n" + objects[i] + "\nendobj\n";
}

const xrefStart = pdf.length;
pdf += "xref\n0 6\n0000000000 65535 f \n";
for (let i = 1; i <= 5; i++) {
  pdf += String(offsets[i]).padStart(10, "0") + " 00000 n \n";
}
pdf += "trailer\n<< /Root 1 0 R /Size 6 >>\nstartxref\n" + xrefStart + "\n%%EOF\n";

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, pdf, "binary");
console.log("Generated placeholder resume.pdf at " + outPath);