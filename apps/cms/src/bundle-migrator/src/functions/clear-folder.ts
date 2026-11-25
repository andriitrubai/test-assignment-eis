import path from "node:path";

import fs from "fs-extra";

const clearFolder = async (folderPath: string): Promise<void> => {
  if (!(await fs.pathExists(folderPath))) {
    console.warn(`Folder not found: ${folderPath}`);
    return;
  }

  const items = await fs.readdir(folderPath);
  for (const item of items) {
    const fullPath = path.join(folderPath, item);
    await fs.remove(fullPath);
  }
};

export default clearFolder;
