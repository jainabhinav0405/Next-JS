import fs from "fs";
import path from "path";

import { fileURLToPath } from "url";
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
console.log(__filename, __dirname);

const uploadDir = path.join(__dirname, "../public/temp");
export const uploadFile = async (req, res) => {
  if (!req.file) {
    res.status(400).send("No Avatar uploaded");
  }
  res.json({
    name: req.body.name,
    avatar: req.file.filename,
  });
};

export const getUserAvatar = async (req, res) => {
  const filePath = path.join(uploadDir, req.params.filename);
  console.log(filePath);

  if (fs.existsSync(filePath)) {
    res.sendFile(filePath);
  } else {
    res.status(404).json({ error: "File not found" });
  }
};

export const deleteAvatar = async (req, res) => {
  const filePath = path.join(uploadDir, req.params.filename);
  console.log(filePath);

  fs.unlink(filePath, (err) => {
    if (err) {
      return res.status(500).json({ error: "Cannot delete file" });
    }
    res.json({ message: "File deleted" });
  });
};
