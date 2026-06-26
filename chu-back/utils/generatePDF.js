import PDFDocument from "pdfkit";

const generatePDF = (title, rows) => {
  const doc = new PDFDocument({ margin: 40, size: "A4" });

  doc.fontSize(18).text(title, { align: "center" });
  doc.moveDown();

  rows.forEach((row) => {
    Object.keys(row).forEach((key) => {
      doc.fontSize(12).text(`${key}: ${row[key]}`);
    });
    doc.moveDown();
  });

  return doc;
};

export default generatePDF;
