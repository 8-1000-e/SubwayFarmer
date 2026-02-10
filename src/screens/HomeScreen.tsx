import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from 'react-native';

interface HomeScreenProps {
  onPlay: () => void;
  onVersus: () => void;
}

export function HomeScreen({ onPlay, onVersus }: HomeScreenProps) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>SUBWAY</Text>
        <Text style={styles.titleAccent}>FARMER</Text>

        <Text style={styles.subtitle}>Endless Runner</Text>

        <TouchableOpacity style={styles.playButton} onPress={onPlay}>
          <Text style={styles.playButtonText}>SOLO</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.versusButton} onPress={onVersus}>
          <Text style={styles.versusButtonText}>VERSUS</Text>
        </TouchableOpacity>

        <View style={styles.instructions}>
          <Text style={styles.instructionText}>Swipe LEFT / RIGHT to switch lanes</Text>
          <Text style={styles.instructionText}>Swipe UP to jump</Text>
          <Text style={styles.instructionText}>Swipe DOWN to slide</Text>
        </View>

        <View style={styles.glowLine} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0d1117',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 40,
  },
  title: {
    fontSize: 48,
    fontWeight: '300',
    color: '#7d8590',
    letterSpacing: 14,
    fontFamily: 'Courier',
  },
  titleAccent: {
    fontSize: 56,
    fontWeight: '900',
    color: '#00e5a0',
    letterSpacing: 6,
    marginTop: -4,
    textShadowColor: 'rgba(0, 229, 160, 0.4)',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 20,
  },
  subtitle: {
    fontSize: 14,
    color: '#4a5560',
    marginTop: 12,
    letterSpacing: 4,
    textTransform: 'uppercase',
  },
  playButton: {
    marginTop: 60,
    backgroundColor: '#00e5a0',
    paddingHorizontal: 64,
    paddingVertical: 18,
    borderRadius: 8,
    shadowColor: '#00e5a0',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 8,
  },
  playButtonText: {
    fontSize: 20,
    fontWeight: '800',
    color: '#0d1117',
    letterSpacing: 6,
  },
  versusButton: {
    marginTop: 16,
    paddingHorizontal: 64,
    paddingVertical: 16,
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: '#00e5a0',
  },
  versusButtonText: {
    fontSize: 20,
    fontWeight: '800',
    color: '#00e5a0',
    letterSpacing: 6,
    textAlign: 'center',
  },
  instructions: {
    marginTop: 50,
    gap: 8,
  },
  instructionText: {
    fontSize: 12,
    color: '#3a4550',
    textAlign: 'center',
    letterSpacing: 1,
    fontFamily: 'Courier',
  },
  glowLine: {
    position: 'absolute',
    bottom: 40,
    width: 120,
    height: 2,
    backgroundColor: '#00e5a0',
    opacity: 0.3,
    borderRadius: 1,
  },
});
