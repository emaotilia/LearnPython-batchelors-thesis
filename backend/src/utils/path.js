import { fileURLToPath } from 'url';

import {
    join,
    dirname
} from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export const getUtilsFolderPath = () => __dirname;

export const getSrcFolderPath = () => dirname(getUtilsFolderPath());

export const getCodeFolderPath = () => join(getSrcFolderPath(), 'code');

export const getCodeFolderFilePath = (fileName) => join(getCodeFolderPath(), fileName);

export const getCertificatesFolderPath = () => join(getSrcFolderPath(), 'certificates');

export const getCertificatesFolderFilePath = (fileName) => join(getCertificatesFolderPath(), fileName);

export const getFilesFolderPath = () => join(getSrcFolderPath(), 'files');

export const getFilesFolderFilePath = (fileName) => join(getFilesFolderPath(), fileName);

export const getJsonFolderPath = () => join(getFilesFolderPath(), 'json');

export const getJsonFolderFilePath = (fileName) => join(getJsonFolderPath(), fileName);

export const getSQLFolderPath = () => join(getFilesFolderPath(), 'sql');

export const getSQLFolderFilePath = (fileName) => join(getSQLFolderPath(), fileName);

export const getExcelFolderPath = () => join(getFilesFolderPath(), 'excel');

export const getExcelFolderFilePath = (fileName) => join(getExcelFolderPath(), fileName);

export const getPublicFolderPath = () => join(getSrcFolderPath(), 'public');

export const getPublicFolderFilePath = (fileName) => join(getPublicFolderPath(), fileName);

export const getImagesFolderPath = () => join(getPublicFolderPath(), 'images');

export const getImagesFolderFilePath = (fileName) => join(getImagesFolderPath(), fileName);