import fs from 'fs';
import path from 'path';
import { parse } from 'csv-parse/sync';

// In-memory cache storing parsed rows per CSV file
const csvCache = new Map();

export function getCsvData(csvFileName, testCaseName) {
  // 1. Load and parse from disk only if this CSV hasn't been read yet
  if (!csvCache.has(csvFileName)) {
    const testDataDir = path.resolve(process.cwd(), process.env.TEST_DATA_DIR || './test-data');
    const csvPath = path.join(testDataDir, csvFileName);

    const records = parse(fs.readFileSync(csvPath), {
      columns: true,
      skip_empty_lines: true,
    });

    csvCache.set(csvFileName, records);
  }

  // 2. Look up the test case from the cached records
  const records = csvCache.get(csvFileName);
  const row = records.find((r) => r.test_case_name === testCaseName);

  if (!row) {
    throw new Error(`Test case "${testCaseName}" not found in ${csvFileName}`);
  }

  // Return a shallow copy so modifying data in one test never affects another
  return { ...row };
}
