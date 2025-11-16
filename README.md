# Cellphone Tower Frequency Allocation

A Node.js application that assigns radio frequencies to cellphone towers using graph coloring algorithms to minimize interference between nearby towers.

## Overview

This project uses a **k-Nearest Neighbors (kNN) graph** to model tower proximity and applies a **Greedy Graph Coloring** algorithm to assign frequencies. Towers that are close to each other receive different frequencies to prevent signal interference.

## Algorithm

1. **Data Extraction**: Reads tower locations (ID, Longitude, Latitude) from CSV file
2. **Distance Calculation**: Computes Euclidean distance between all tower pairs
3. **kNN Graph Construction**: Creates a graph where each tower is connected to its k nearest neighbors
4. **Frequency Assignment**: Uses greedy coloring to assign frequencies ensuring no adjacent towers share the same frequency

## Requirements

- **Node.js** (v12 or higher)
- **npm** (comes with Node.js)

## Installation

1. Clone this repository:

```bash
git clone <your-repo-url>
cd cellphone-tower-assignment
```

2. No additional npm packages required (uses built-in Node.js modules only)

## Usage

1. Ensure your tower data is in `location-file.csv` with the following format:

```csv
Cell ID,Easting,Northing,Long,Lat
A,536660,183800,-0.03098,51.53657
B,537032,184006,-0.02554,51.53833
...
```

2. Run the program:

```bash
node frequency-allocator.js
```

3. The output will show frequency assignments for each tower:

```
Color Assignment: {
  A: 110,
  B: 111,
  C: 112,
  ...
}
```

## Configuration

You can adjust these parameters in the `main()` function:

- **`frequencies`**: Array of available frequencies (default: `[110,111,112,113,114,115]`)
- **`k`**: Number of nearest neighbors to consider (default: `5`)
  - Lower k = more frequency reuse, less interference prevention
  - Higher k = less frequency reuse, better interference prevention
  - Recommended: k should be less than the number of available frequencies

## File Structure

```
├── frequency-allocator.js    # Main application file
├── location-file.csv          # Tower location data
├── README.md                  # This file
└── package.json               # Project metadata
```

## Functions

### `extractData(data)`

Parses CSV data and extracts tower IDs and coordinates

### `readCSVFile(filePath)`

Asynchronously reads CSV file and returns structured data

### `euclidianDistance(long1, lat1, long2, lat2)`

Calculates Euclidean distance between two coordinate points

### `kNNGraph(labels, long, lat, k)`

Builds a k-Nearest Neighbors graph of towers

### `greedyColoring(kNNPlot, frequencies)`

Assigns frequencies using greedy graph coloring algorithm

## How It Works

### k-Nearest Neighbors Graph

For each tower, the algorithm:

1. Calculates distance to all other towers
2. Sorts by distance (closest first)
3. Selects the k nearest towers as neighbors

### Greedy Coloring

For each tower, the algorithm:

1. Checks which frequencies its neighbors are using
2. Assigns the first available frequency not used by neighbors
3. Ensures no two neighboring towers share the same frequency

## Troubleshooting

**Problem**: Tower receives no frequency assignment

**Solution**: This happens when all k neighbors use different frequencies. Try:

- Reducing `k` value (e.g., from 6 to 4 or 5)
- Increasing the number of available frequencies

## License

MIT

## Author

Zanrich van Rensburg
