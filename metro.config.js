const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Add 3D asset extensions
config.resolver.assetExts.push('glb', 'gltf', 'obj', 'mtl', 'hdr');

module.exports = config;
