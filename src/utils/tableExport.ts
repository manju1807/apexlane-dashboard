const MIN_COLUMN_WIDTH = 10;
const MAX_COLUMN_WIDTH = 30;
const XLSX_TYPE =
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';

interface ExportOptions {
  /** Every row needs the same keys. They become the column headers. */
  data: object[];
  filename: string;
  sheetName: string;
}

export const exportTableData = async ({
  data,
  filename,
  sheetName,
}: ExportOptions): Promise<void> => {
  if (data.length === 0) {
    return;
  }

  // The spreadsheet library is large, so it only loads for an export.
  const { default: ExcelJS } = await import('exceljs');
  const workbook = new ExcelJS.Workbook();
  const worksheet = workbook.addWorksheet(sheetName);

  const rows = data.map((row) => Object.values(row));
  worksheet.columns = Object.keys(data[0]).map((header, index) => {
    const longest = Math.max(
      header.length,
      ...rows.map((row) => String(row[index] ?? '').length)
    );
    return {
      header,
      width: Math.min(
        Math.max(longest + 2, MIN_COLUMN_WIDTH),
        MAX_COLUMN_WIDTH
      ),
    };
  });
  worksheet.addRows(rows);

  const buffer = await workbook.xlsx.writeBuffer();
  const url = URL.createObjectURL(new Blob([buffer], { type: XLSX_TYPE }));
  const link = document.createElement('a');
  link.href = url;
  link.download = `${filename}.xlsx`;
  link.click();
  URL.revokeObjectURL(url);
};
