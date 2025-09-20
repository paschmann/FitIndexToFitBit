# FitIndex to Fitbit Converter

A simple Node.js utility that converts FitIndex smart scale CSV export data to Fitbit-compatible CSV format for easy data migration.

## Overview

This tool helps you transfer your weight, BMI, and body fat percentage data from FitIndex smart scales to Fitbit and other fitness platforms by converting the CSV export format. The Fitbit CSV format is widely supported by many fitness platforms including Garmin Connect, making this converter useful for migrating data between different health tracking ecosystems.

Many users find this tool valuable when switching from FitIndex scales to other fitness platforms that don't natively import FitIndex data, or when consolidating health data from multiple sources into a single platform like Garmin Connect.

## Features

- Converts FitIndex CSV exports to Fitbit-compatible format
- Preserves weight, BMI, and body fat percentage data
- Handles timestamp format conversion automatically
- Sorts data chronologically
- Validates and cleans data entries
- Command-line interface with customizable file paths
- Error handling and detailed logging

## Installation

### Prerequisites
- Node.js (version 12.0.0 or higher)
- npm (comes with Node.js)

### Setup
1. Clone or download this repository
2. Navigate to the project directory
3. Install dependencies:
   ```bash
   npm install
   ```

## Usage

### Exporting Data from FitIndex App

Before using this converter, you need to export your data from the FitIndex mobile app:

1. Open the FitIndex app on your smartphone
2. Select the **Trends** tab at the bottom of the screen
3. Click **Select Data** in the top right corner
4. Pick the data range to export using the calendar interface
   - **Optional**: To export all your data, click the 3 dots in the top right corner and select **Select All**
5. Click **Export** in the bottom left corner and choose to send the file via email or AirDrop it to yourself
6. Save the exported CSV file and place it in the directory where you will run this converter

### Basic Usage
1. Export your data from the FitIndex app as described above
2. Place the CSV file in the project directory and name it `fitindex-data.csv`
3. Run the converter:
   ```bash
   npm start
   ```
4. The converted file will be saved as `fitbit-weight-export.csv`

### Custom File Paths
You can specify custom input and output file paths:
```bash
node convert.js input-file.csv output-file.csv
```

### Examples
```bash
# Using default file names
npm run convert

# Using custom file names
node convert.js my-fitindex-export.csv my-fitbit-import.csv
```

## File Formats

### Input Format (FitIndex)
The tool expects a CSV file exported from the FitIndex app with the following columns:
- `Time of Measurement`: Date and time in "MM/DD/YYYY, HH:MM:SS" format
- `Weight(kg)`: Weight in kilograms
- `BMI`: Body Mass Index
- `Body Fat(%)`: Body fat percentage

Example:
```csv
Time of Measurement,Weight(kg),BMI,Body Fat(%),Fat-free Body Weight(kg),...
"01/15/2024, 08:30:15",75.2,24.1,15.8,63.3,...
```

### Output Format (Fitbit)
The tool generates a CSV file compatible with Fitbit's import format:
```csv
Body
Date,Weight,BMI,Fat
2024-01-15,75.20,24.10,15.80
```

## Data Conversion Details

The converter performs the following transformations:

1. **Timestamp Conversion**: Converts "MM/DD/YYYY, HH:MM:SS" to "YYYY-MM-DD"
2. **Data Cleaning**: Validates numeric values and sets invalid entries to "0.00"
3. **Sorting**: Orders entries chronologically by date
4. **Filtering**: Removes entries with missing or invalid weight data
5. **Formatting**: Rounds numeric values to 2 decimal places

## Error Handling

The tool includes comprehensive error handling for:
- Missing input files
- Invalid CSV format
- Malformed timestamps
- Invalid numeric data
- Empty datasets

## Sample Data

The repository includes sample files for testing:
- `fitindex-data.csv`: Sample FitIndex export data
- `sample-fitbit-output.csv`: Expected output format

## Troubleshooting

### Common Issues

**File not found error**
- Ensure your FitIndex CSV file is in the correct location
- Check that the filename matches what you're specifying

**No data converted**
- Verify your CSV has the required columns
- Check that weight values are valid numbers
- Ensure timestamps are in the correct format

**Invalid timestamp format**
- FitIndex exports should use "MM/DD/YYYY, HH:MM:SS" format
- Check for extra spaces or different date separators

### Getting Help

If you encounter issues:
1. Check that your FitIndex CSV export matches the expected format
2. Try with the provided sample data to verify the tool works
3. Review error messages for specific guidance
4. Open an issue on GitHub with details about your problem

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request. For major changes, please open an issue first to discuss what you would like to change.

### Development Setup
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test with sample data
5. Submit a pull request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Platform Compatibility

The generated Fitbit CSV format is compatible with:
- Fitbit platforms for direct import
- Garmin Connect (supports Fitbit CSV format)
- Many other fitness and health tracking platforms
- Third-party health data aggregation tools

This makes the converter useful not just for Fitbit users, but for anyone wanting to migrate FitIndex data to platforms that support the widely-adopted Fitbit CSV format.

## Disclaimer

This tool is not affiliated with FitIndex, Fitbit, or Garmin. It's an independent utility created to help users migrate their health data between platforms. Always backup your original data before conversion.

## Version History

- **1.0.0**: Initial release with core conversion functionality