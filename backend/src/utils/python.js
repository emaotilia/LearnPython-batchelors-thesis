import { spawn } from "child_process";

export const runPythonScript = async (path, input) => {
    return new Promise((resolve, reject) => {
        const pythonProcess = spawn('python', [path]);

        let output = "";

        pythonProcess.stdin.write(input);
        pythonProcess.stdin.end();

        pythonProcess.stdout.on("data", (data) => {
            output += data.toString();
        });

        pythonProcess.stderr.on("data", (data) => {
            reject(data.toString().trim());
        });

        pythonProcess.on("close", () => {
            resolve(output.trim());
        });
    });
}