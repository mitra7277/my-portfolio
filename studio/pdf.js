import { PDFDocument } from "pdf-lib";
// Canvas uses the browser's Hindi and rupee glyphs for the local export.
export async function download(title, lines) {
  await document.fonts.ready;
  const doc = await PDFDocument.create();
  doc.setTitle(title);
  const canvas = document.createElement("canvas");
  canvas.width = 1240;
  canvas.height = 1754;
  const g = canvas.getContext("2d");
  g.scale(2, 2);
  let y = 0;
  function start() {
    g.fillStyle = "white";
    g.fillRect(0, 0, 620, 877);
    g.fillStyle = "#101b39";
    g.fillRect(0, 0, 620, 146);
    g.fillStyle = "#bdcaff";
    g.font = "bold 13px Arial";
    g.fillText(
      "MITRANJAN    /    STUDIO                                 " +
        new Date().toLocaleDateString("en-IN"),
      42,
      48,
    );
    g.fillStyle = "white";
    g.font = "bold 25px Arial";
    g.fillText(title, 42, 102, 530);
    y = 192;
  }
  async function finish() {
    g.fillStyle = "#4557c5";
    g.fillRect(42, 801, 536, 2);
    g.font = "13px Arial";
    g.fillText(
      title.startsWith("Estimate")
        ? "Indicative estimate only. Final scope and rates require approval."
        : "Interactive Demo — No real transactions or client records.",
      42,
      836,
    );
    doc
      .addPage([620, 877])
      .drawImage(await doc.embedPng(canvas.toDataURL()), {
        x: 0,
        y: 0,
        width: 620,
        height: 877,
      });
  }
  start();
  for (const line of lines) {
    g.font = "16px Arial";
    let text = "";
    for (const part of String(line).split(" ")) {
      if (g.measureText(text + part).width > 525) {
        g.fillStyle = "#18213d";
        g.fillText(text, 42, y, 530);
        y += 24;
        text = "";
      }
      if (y > 770) {
        await finish();
        start();
        g.font = "16px Arial";
      }
      text += part + " ";
    }
    g.fillStyle = "#18213d";
    g.fillText(text, 42, y, 530);
    y += 37;
    if (y > 770) {
      await finish();
      start();
    }
  }
  await finish();
  const a = document.createElement("a");
  a.href = URL.createObjectURL(
    new Blob([await doc.save()], { type: "application/pdf" }),
  );
  a.download = title + ".pdf";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 30000);
}
