// Lane positions (X coordinates)
export const LANE_WIDTH = 2.5;
export const LANES = [-LANE_WIDTH, 0, LANE_WIDTH] as const;
export const LANE_COUNT = 3;
export const DEFAULT_LANE = 1; // center

// Player dimensions
export const PLAYER_WIDTH = 0.8;
export const PLAYER_HEIGHT = 1.8;
export const PLAYER_DEPTH = 0.8;

// Jump & slide
export const JUMP_HEIGHT = 1.8;
export const JUMP_DURATION = 0.6; // seconds
export const SLIDE_DURATION = 0.5;
export const SLIDE_SCALE_Y = 0.4; // squash player height

// Track
export const TRACK_SEGMENT_LENGTH = 20;
export const TRACK_WIDTH = 10;
export const TRACK_SEGMENTS_VISIBLE = 8;
export const TRACK_POOL_SIZE = 10;

// Speed
export const BASE_SPEED = 14;
export const MAX_SPEED = 35;
export const SPEED_INCREMENT = 0.25; // per second

// Obstacles
export const OBSTACLE_SPAWN_INTERVAL = 10; // distance between spawn checks
export const OBSTACLE_MIN_GAP = 4; // minimum distance between obstacles

// Coins
export const COIN_RADIUS = 0.35;
export const COIN_VALUE = 10;
export const COINS_PER_CLUSTER = 3;

// Swipe detection
export const SWIPE_THRESHOLD = 30; // pixels
export const SWIPE_VELOCITY_THRESHOLD = 0.3;

// Camera
export const CAMERA_OFFSET_Y = 5;
export const CAMERA_OFFSET_Z = 10;
export const CAMERA_LOOK_AHEAD = 5;

// Colors — Underground Bloom palette
export const COLORS = {
  // Base
  tunnelDark: '#1a2233',
  tunnelWall: '#4a4540',
  concrete: '#5a5550',
  concreteLight: '#6a6560',

  // Track
  track: '#2a2a30',
  trackRail: '#706a65',
  trackMoss: '#00e5a0',
  trackTie: '#3a3530',

  // Life — bioluminescent
  glowTeal: '#00e5a0',
  glowTealDim: '#00734f',
  glowViolet: '#b44aff',
  glowVioletDim: '#5a2580',
  moss: '#1a6b4a',
  vine: '#2aaa6a',
  mushroom: '#d68fff',

  // Collectible
  seed: '#ffb020',
  seedGlow: '#ff9500',

  // Danger
  dangerRed: '#ff2d55',
  dangerRedDark: '#991a33',
  cautionYellow: '#e5c100',
  cautionYellowDark: '#8a7500',

  // Player
  hoodie: '#4ac76a',
  hoodieAccent: '#2a9a4a',
  beanie: '#ff8830',
  jeans: '#4466aa',
  sneakers: '#f0f0f0',
  sneakerSole: '#dddddd',
  skin: '#e0a878',
  backpack: '#cc6622',

  // Atmosphere
  fog: '#1a2a2a',
  ambientLight: '#4a8a8a',
  warmLight: '#fff0d0',

  // UI
  uiBase: '#0d1117',
  uiSurface: '#161b22',
  uiText: '#e6edf3',
  uiTextDim: '#7d8590',
  uiAccent: '#00e5a0',
  uiDanger: '#ff2d55',
} as const;
