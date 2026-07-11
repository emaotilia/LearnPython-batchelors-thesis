import fs from "fs";

import {
    promises,
    constants
} from "fs";

export const readFileAsString = async (filepath) => {
    return new Promise((resolve, reject) => {
        fs.readFile(filepath, 'utf8', (error, data) => {
            if (error) {
                reject(error);
            } else {
                resolve(data);
            }
        });
    });
}

export const writeToFile = (fileName, content) => {
    return new Promise((resolve, reject) => {
        fs.writeFile(fileName, content, (error) => {
            if (error) {
                reject(error);
            } else {
                resolve(`File ${fileName} created successfully`)
            }
        });
    })
}

export const checkFileExists = async (fileName) => {
    try {
        await promises.access(fileName, constants.F_OK);
        return true;
    }
    catch (error) {
        return false;
    }
}

export const getOptionFlag = async (fileName) => {
    const fileExists = await checkFileExists(fileName);
    return fileExists ? 'w' : 'wx';
}