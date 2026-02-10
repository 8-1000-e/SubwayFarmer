import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import { RaceResult } from '../game/types';

interface ResultScreenProps {
  score: number;
  coins: number;
  distance: number;
  onPlayAgain: () => void;
  onHome: () => void;
  raceResult?: RaceResult | null;
}

export function ResultScreen({
  score,
  coins,
  distance,
  onPlayAgain,
  onHome,
  raceResult,
}: ResultScreenProps) {
  const isMultiplayer = !!raceResult;

  let headlineText = 'GAME OVER';
  let headlineColor = '#ffffff';
  if (raceResult) {
    if (raceResult.winner === 'you') {
      headlineText = 'YOU WIN';
      headlineColor = '#00e5a0';
    } else if (raceResult.winner === 'opponent') {
      headlineText = 'YOU LOSE';
      headlineColor = '#ff2d55';
    } else {
      headlineText = 'DRAW';
      headlineColor = '#ffb020';
    }
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={[styles.title, { color: headlineColor }]}>{headlineText}</Text>

        <View style={styles.statsContainer}>
          <View style={styles.statRow}>
            <Text style={styles.statLabel}>{isMultiplayer ? 'YOUR DISTANCE' : 'DISTANCE'}</Text>
            <Text style={styles.statValue}>{Math.floor(distance)}m</Text>
          </View>

          {raceResult && (
            <View style={styles.statRow}>
              <Text style={styles.statLabel}>OPPONENT</Text>
              <Text style={styles.statValueOpponent}>
                {Math.floor(raceResult.opponentDistance)}m
              </Text>
            </View>
          )}

          {!isMultiplayer && (
            <>
              <View style={styles.statRow}>
                <Text style={styles.statLabel}>SCORE</Text>
                <Text style={styles.statValue}>{score}</Text>
              </View>
              <View style={styles.statRow}>
                <Text style={styles.statLabel}>SEEDS</Text>
                <Text style={styles.statValueSeed}>{coins}</Text>
              </View>
            </>
          )}
        </View>

        <TouchableOpacity style={styles.playAgainButton} onPress={onPlayAgain}>
          <Text style={styles.playAgainText}>
            {isMultiplayer ? 'REMATCH' : 'PLAY AGAIN'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.homeButton} onPress={onHome}>
          <Text style={styles.homeText}>
            {isMultiplayer ? 'SURFACE' : 'HOME'}
          </Text>
        </TouchableOpacity>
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
    fontSize: 38,
    fontWeight: '900',
    letterSpacing: 6,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 20,
  },
  statsContainer: {
    marginTop: 40,
    width: '100%',
    gap: 12,
  },
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.08)',
  },
  statLabel: {
    fontSize: 12,
    color: '#7d8590',
    letterSpacing: 3,
    fontWeight: '600',
    fontFamily: 'Courier',
  },
  statValue: {
    fontSize: 26,
    color: '#e6edf3',
    fontWeight: '800',
    fontFamily: 'Courier',
  },
  statValueOpponent: {
    fontSize: 26,
    color: '#00e5a0',
    fontWeight: '800',
    fontFamily: 'Courier',
  },
  statValueSeed: {
    fontSize: 26,
    color: '#ffb020',
    fontWeight: '800',
    fontFamily: 'Courier',
  },
  playAgainButton: {
    marginTop: 50,
    backgroundColor: '#00e5a0',
    paddingHorizontal: 50,
    paddingVertical: 16,
    borderRadius: 8,
    shadowColor: '#00e5a0',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 6,
  },
  playAgainText: {
    fontSize: 18,
    fontWeight: '800',
    color: '#0d1117',
    letterSpacing: 4,
  },
  homeButton: {
    marginTop: 16,
    paddingHorizontal: 50,
    paddingVertical: 14,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.12)',
  },
  homeText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#7d8590',
    letterSpacing: 4,
  },
});
