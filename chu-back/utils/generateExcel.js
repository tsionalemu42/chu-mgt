import ExcelJS from "exceljs";

const generateExcel = async (sheetName, columns, data) => {
  const workbook = new ExcelJS.Workbook();
  const worksheet = workbook.addWorksheet(sheetName);

  worksheet.columns = columns;

  data.forEach((item) => {
    worksheet.addRow(item);
  });

  worksheet.getRow(1).font = { bold: true };

  return workbook;
};

export default generateExcel;
