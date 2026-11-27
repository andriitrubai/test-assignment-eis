const formatsByMimeType: Record<string, string> = {
  "application/pdf": "PDF",
  "application/msword": "DOC",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document": "DOCX",
  "application/vnd.ms-excel": "XLS",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": "XLSX",
  "application/vnd.ms-powerpoint": "PPT",
  "application/vnd.openxmlformats-officedocument.presentationml.presentation": "PPTX",
  "application/vnd.oasis.opendocument.text": "ODT",
  "application/vnd.oasis.opendocument.spreadsheet": "ODS",
  "application/rtf": "RTF",
  "application/zip": "ZIP",
  "text/plain": "TXT",
  "text/csv": "CSV",
  "image/jpeg": "JPG",
  "image/png": "PNG",
};

const extensionPattern = /\.([a-z0-9]{1,5})$/i;

export const toFileFormat = (filename: string | null, mimeType: string | null): string | null => {
  const extension = filename === null ? undefined : extensionPattern.exec(filename)?.[1];

  if (extension !== undefined) {
    return extension.toUpperCase();
  }

  return mimeType === null ? null : (formatsByMimeType[mimeType] ?? null);
};
