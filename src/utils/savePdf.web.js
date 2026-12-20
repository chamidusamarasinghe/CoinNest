// Save a PDF file in the browser. It goes to the Downloads folder.
// Expo picks this file automatically when the app runs in a browser.

import html2pdf from 'html2pdf.js';

export async function savePdf(html, fileName) {
  const options = {
    filename: fileName,
    margin: 10, // mm
    html2canvas: { scale: 2 }, // sharper text
    pagebreak: { avoid: 'tr' }, // do not cut a table row in two
  };
  await html2pdf().set(options).from(html).save();
  return true;
}
