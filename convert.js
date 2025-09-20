const fs = require('fs');
const Papa = require('papaparse');
const path = require('path');

/**
 * FitIndex to Fitbit CSV Converter
 * Converts FitIndex smart scale export data to Fitbit-compatible format
 */

class FitIndexConverter {
  constructor(inputFile = 'fitindex-data.csv', outputFile = 'fitbit-weight-export.csv') {
    this.inputFile = inputFile;
    this.outputFile = outputFile;
  }

  /**
   * Validates if the input file exists and is readable
   */
  validateInputFile() {
    if (!fs.existsSync(this.inputFile)) {
      throw new Error(`Input file '${this.inputFile}' not found`);
    }
  }

  /**
   * Cleans and validates numeric values
   */
  cleanValue(value) {
    if (value === null || value === undefined || isNaN(value)) {
      return "0.00";
    }
    return parseFloat(value).toFixed(2);
  }

  /**
   * Converts FitIndex timestamp to Fitbit date format
   */
  convertTimestamp(timestamp) {
    if (!timestamp) return null;

    try {
      const [datePart, timePart] = timestamp.split(', ');
      const [month, day, year] = datePart.split('/');

      // Return YYYY-MM-DD format
      return `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`;
    } catch (error) {
      console.warn(`Invalid timestamp format: ${timestamp}`);
      return null;
    }
  }

  /**
   * Converts a single FitIndex row to Fitbit format
   */
  convertRow(row) {
    const date = this.convertTimestamp(row["Time of Measurement"]);
    if (!date) return null;

    return {
      "Date": date,
      "Weight": this.cleanValue(row["Weight(kg)"]),
      "BMI": this.cleanValue(row["BMI"]),
      "Fat": this.cleanValue(row["Body Fat(%)"])
    };
  }

  /**
   * Main conversion process
   */
  convert() {
    console.log('Starting FitIndex to Fitbit conversion...');

    try {
      // Validate input file
      this.validateInputFile();

      // Read and parse CSV
      console.log(`Reading data from: ${this.inputFile}`);
      const fileContent = fs.readFileSync(this.inputFile, 'utf8');

      const parsedData = Papa.parse(fileContent, {
        header: true,
        dynamicTyping: true,
        skipEmptyLines: true,
        delimitersToGuess: [',', '\t', '|', ';']
      });

      if (parsedData.errors.length > 0) {
        console.warn('Parse warnings:', parsedData.errors);
      }

      // Convert data
      console.log(`Processing ${parsedData.data.length} records...`);
      const convertedData = parsedData.data
        .map(row => this.convertRow(row))
        .filter(row => row !== null && row.Weight !== "0.00");

      if (convertedData.length === 0) {
        throw new Error('No valid data found to convert');
      }

      // Sort by date
      convertedData.sort((a, b) => new Date(a.Date) - new Date(b.Date));

      // Generate CSV
      const csvContent = Papa.unparse(convertedData, {
        header: true,
        delimiter: ",",
        quotes: false
      });

      // Add Fitbit header requirement
      const finalCsv = "Body\n" + csvContent;

      // Write output file
      fs.writeFileSync(this.outputFile, finalCsv);

      console.log(`✅ Conversion complete!`);
      console.log(`📊 Converted ${convertedData.length} records`);
      console.log(`📁 Output saved to: ${this.outputFile}`);

      return {
        success: true,
        recordsProcessed: convertedData.length,
        outputFile: this.outputFile
      };

    } catch (error) {
      console.error('❌ Conversion failed:', error.message);
      return {
        success: false,
        error: error.message
      };
    }
  }
}

// CLI usage
if (require.main === module) {
  const args = process.argv.slice(2);
  const inputFile = args[0] || 'fitindex-data.csv';
  const outputFile = args[1] || 'fitbit-weight-export.csv';

  console.log('FitIndex to Fitbit CSV Converter');
  console.log('================================');

  const converter = new FitIndexConverter(inputFile, outputFile);
  const result = converter.convert();

  process.exit(result.success ? 0 : 1);
}

module.exports = FitIndexConverter;