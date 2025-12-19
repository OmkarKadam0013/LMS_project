import PDFDocument from "pdfkit";
import fs from "fs";
import path from "path";

export const generateCertificatePDF = ({
  studentName,
  courseTitle,
  issueDate
}) => {
  const certificatesDir = path.join("Public", "certificates");

  if (!fs.existsSync(certificatesDir)) {
    fs.mkdirSync(certificatesDir, { recursive: true });
  }

  const fileName = `${studentName}-${courseTitle}.pdf`.replace(/\s+/g, "_");
  const filePath = path.join(certificatesDir, fileName);

  const doc = new PDFDocument({ size: "A4", layout: "landscape" });
  doc.pipe(fs.createWriteStream(filePath));

  doc.fontSize(28).text("Certificate of Completion", { align: "center" });
  doc.moveDown(2);

  doc.fontSize(18).text(`This certifies that`, { align: "center" });
  doc.moveDown();

  doc.fontSize(26).text(studentName, { align: "center", underline: true });
  doc.moveDown();

  doc.fontSize(18).text(`has successfully completed the course`, {
    align: "center"
  });
  doc.moveDown();

  doc.fontSize(24).text(courseTitle, { align: "center" });
  doc.moveDown(2);

  doc.fontSize(14).text(`Issued on: ${issueDate}`, { align: "center" });

  doc.end();

  return filePath;
};
