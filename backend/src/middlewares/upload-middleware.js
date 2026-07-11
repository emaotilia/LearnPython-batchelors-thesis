import fs from "fs";

import multer from "multer";

import OnlyImageFilesException from "../exceptions/only-image-files-exception.js";

import { split } from "../utils/string.js";

import { randomUUID } from "crypto";

import { userService } from "../services/index.js";

import {
    getImagesFolderPath,
    getImagesFolderFilePath
} from "../utils/path.js";

const cbDeleteFile = (error) => {
    if (error)
        throw error
}

const cbReadDir = (error, files, avatarUri) => {
    if (error) {
        throw error;
    }

    for (const file of files) {
        const fileUUID = file.split('.')[0];
        const avatarUUID = avatarUri.split('.')[0];
        const filePath = getImagesFolderFilePath(file);
        if (fileUUID === avatarUUID) {
            fs.unlink(filePath, cbDeleteFile)
        }
    }
}

const storage = multer.diskStorage({
    destination: getImagesFolderPath(),
    filename: async (req, file, cb) => {
        const user = await userService.getById(req.params.id);

        const avatarUri = user ? user.avatarUri : undefined;

        avatarUri && fs.readdir(getImagesFolderPath(), (error, files) => cbReadDir(error, files, avatarUri));

        const uuid = randomUUID();
        const fileExtension = split(file.originalname, '.', -1).toLocaleLowerCase();
        const newFileName = `${uuid}.${fileExtension}`

        if (user) {
            await userService.updateById(user.id, { avatarUri: newFileName });
        }

        cb(null, newFileName);
    }
})

const uploadMiddleware = multer({
    storage: storage,
    fileFilter: function (_req, file, cb) {
        if (!file.originalname.toLocaleLowerCase().match(/\.(jpg|jpeg|png)$/)) {
            return cb(new OnlyImageFilesException('Doar fisierele de tip imagine sunt acceptate!'));
        }
        cb(null, true);
    },
});

export default uploadMiddleware;