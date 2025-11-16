const fs = require("fs");

const extractData = (data) => {
    var allLines = data.split(/\r\n|\n/);
    var headers = allLines[0].split(',');
    var result = [];
    var label = [];
    var long = [];
    var lat = [];

     for (var i = 1; i < allLines.length; i++) {
        var row = allLines[i].split(',');
        if (row.length == headers.length) {
            for (var j = 0; j < headers.length; j++) {
                if (headers[j].includes("ID")) label.push(row[j]);
                if (headers[j].includes("Long")) long.push(row[j]);
                if (headers[j].includes("Lat")) lat.push(row[j]);
            }
        }
    };
    return {label, long, lat};
}

const readCSVFile = (filePath) => {   
    return new Promise((resolve, reject) => {
        fs.readFile(filePath, "utf-8", (err, data) => {
            if(err){
                reject(err);
            } else {
                let extractedData = extractData(data);
                resolve(extractedData);
            }
        });
    });
}

const euclidianDistance = (long1, lat1, long2, lat2) => {
    let firstVal = Math.pow((long2 - long1), 2);
    let secondVal = Math.pow((lat2 - lat1), 2);
    return Math.sqrt(firstVal + secondVal);
}

const kNNGraph = (labels, long, lat, k) => {
    let outPut = [];

    for(let i = 0; i < labels.length; i++){
        let currentLabel = labels[i];
        let distances = [];
        for(let j = 0; j < labels.length; j++){
            if(i !== j){
                let nextLAbel = labels[j];
                let distance = euclidianDistance(long[i], lat[i],long[j],lat[j]);
                distances.push({label: nextLAbel, distance: distance, index: j});
            }
        }
        distances.sort((a,b) => a.distance - b.distance);

        let nearestNeighbour = distances.slice(0,k);
        outPut.push({label: currentLabel, neighbors: nearestNeighbour});
    }
    return outPut;
}

const greedyColoring = (kNNPlot, frequencies) => {
    let frequencyAssignment = {};

    for(let i = 0; i < kNNPlot.length; i++){
        let usedFrequencies = new Set();
        let neighbours = kNNPlot[i].neighbors;
        for(let j = 0; j < neighbours.length; j++){
            if(frequencyAssignment[neighbours[j].label] !== undefined){
                usedFrequencies.add(frequencyAssignment[neighbours[j].label]);
            }
        }

        for(let f = 0; f < frequencies.length; f++){
            if(!usedFrequencies.has(frequencies[f])){
                frequencyAssignment[kNNPlot[i].label] = frequencies[f];
                break;
            }
        }
    }
    return frequencyAssignment;
}

const main = async () => {
  try {
    let frequencies = [110,111,112,113,114,115];
    const {label, long, lat} = await readCSVFile("location-file.csv");
    let k = 5;
    let kNNPlot = kNNGraph(label, long, lat,k);
    let colorAssignment = greedyColoring(kNNPlot, frequencies);
    console.log("Color Assignment:", colorAssignment);

  } catch (err) {
    console.error('Error:', err);
  }
}

main();