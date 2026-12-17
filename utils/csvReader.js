import fs from 'fs';
import path from 'path';
import { parse } from 'csv-parse/sync';

export function readCSV(filePath) {
    return parse(fs.readFileSync(filePath, 'utf-8'), {
        columns: true,
        skip_empty_lines: true,
        trim: true
    });
}
<<<<<<< HEAD

const csvPath = path.resolve(process.cwd(), 'testdata/invalidLogin.csv');

// Get a particular test case from invalidLogin CSV
export function getLoginTestData(testCaseName) {
=======
>>>>>>> 7bfd19d26f80ea17546e15826d06fe21d52f7a1b

const testDataDir = path.resolve(process.cwd(), process.env.TEST_DATA_DIR || './testdata');
// Get a particular test case from CSV test data 
//export function getLoginTestData(testCaseName) {
export function getCSVTestData(csvFileName, testCaseName) {
    //const csvPath = path.resolve(process.cwd(), 'testdata/invalidLogin.csv');
    const csvPath = path.join(testDataDir, csvFileName);
    const loginData = readCSV(csvPath);

    const selectedData = loginData.find(
        data => data.test_case_name === testCaseName
    );

    if (!selectedData) {
        throw new Error(`Test case "${testCaseName}" not found in CSV file`);
    }

    return selectedData;
<<<<<<< HEAD
}

=======
}
>>>>>>> 7bfd19d26f80ea17546e15826d06fe21d52f7a1b
