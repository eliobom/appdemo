const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Ignore nested node_modules to reduce file watching overhead
config.resolver.blockList = [
  /node_modules\/.*\/node_modules/,
];

// Optimize worker threads
config.maxWorkers = 2;

module.exports = config;
