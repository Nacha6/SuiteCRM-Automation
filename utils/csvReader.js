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

const csvPath = path.resolve(process.cwd(), 'test-data/invalidLogin.csv');

// Get a particular test case from invalidLogin CSV
export function getLoginTestData(testCaseName) {

    const loginData = readCSV(csvPath);

    const selectedData = loginData.find(
        data => data.test_case_name === testCaseName
    );

    if (!selectedData) {
        throw new Error(`Test case "${testCaseName}" not found in CSV file`);
    }

    return selectedData;
}

