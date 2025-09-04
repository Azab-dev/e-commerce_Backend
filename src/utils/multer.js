import multer, { diskStorage } from "multer";

export const fileUpload = () => {
  const fileFilter = (req, file, cb) => {
    return cb(null, true);
  };
  return multer({ storage: diskStorage({}), fileFilter });
};
