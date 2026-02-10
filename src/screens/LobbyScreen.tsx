import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ActivityIndicator,
} from 'react-native';
import { MultiplayerData } from '../multiplayer/useMultiplayer';

interface LobbyScreenProps {
  multiplayer: MultiplayerData;
  onBack: () => void;
}

type LobbyMode = 'choose' | 'create' | 'join';

export function LobbyScreen({ multiplayer, onBack }: LobbyScreenProps) {
  const [mode, setMode] = useState<LobbyMode>('choose');
  const [joinCode, setJoinCode] = useState('');

  const handleCreate = () => {
    setMode('create');
    multiplayer.createLobby();
  };

  const handleJoin = () => {
    if (joinCode.length === 4) {
      multiplayer.joinLobby(joinCode.toUpperCase());
    }
  };

  const handleBack = () => {
    multiplayer.reset();
    if (mode === 'choose') {
      onBack();
    } else {
      setMode('choose');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>VERSUS</Text>

        {mode === 'choose' && (
          <>
            <TouchableOpacity style={styles.primaryButton} onPress={handleCreate}>
              <Text style={styles.primaryButtonText}>CREATE LOBBY</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.outlineButton}
              onPress={() => setMode('join')}
            >
              <Text style={styles.outlineButtonText}>JOIN LOBBY</Text>
            </TouchableOpacity>
          </>
        )}

        {mode === 'create' && (
          <>
            {multiplayer.lobbyCode ? (
              <View style={styles.codeContainer}>
                <Text style={styles.codeLabel}>LOBBY CODE</Text>
                <Text style={styles.codeValue}>{multiplayer.lobbyCode}</Text>
                <View style={styles.waitingRow}>
                  <ActivityIndicator color="#00e5a0" size="small" />
                  <Text style={styles.waitingText}>Waiting for opponent...</Text>
                </View>
              </View>
            ) : !multiplayer.error ? (
              <View style={styles.waitingRow}>
                <ActivityIndicator color="#00e5a0" size="small" />
                <Text style={styles.waitingText}>Connecting to server...</Text>
              </View>
            ) : null}
          </>
        )}

        {mode === 'join' && (
          <>
            <Text style={styles.inputLabel}>ENTER CODE</Text>
            <TextInput
              style={styles.codeInput}
              value={joinCode}
              onChangeText={(t) => setJoinCode(t.toUpperCase().slice(0, 4))}
              placeholder="ABCD"
              placeholderTextColor="#3a4550"
              autoCapitalize="characters"
              maxLength={4}
              autoFocus
            />
            <TouchableOpacity
              style={[styles.primaryButton, joinCode.length < 4 && styles.disabledButton]}
              onPress={handleJoin}
              disabled={joinCode.length < 4}
            >
              <Text style={styles.primaryButtonText}>JOIN</Text>
            </TouchableOpacity>
          </>
        )}

        {multiplayer.error && (
          <View style={styles.errorContainer}>
            <Text style={styles.errorText}>{multiplayer.error}</Text>
            {mode !== 'choose' && (
              <TouchableOpacity
                style={styles.retryButton}
                onPress={() => {
                  if (mode === 'create') handleCreate();
                  else if (mode === 'join' && joinCode.length === 4) handleJoin();
                }}
              >
                <Text style={styles.retryText}>RETRY</Text>
              </TouchableOpacity>
            )}
          </View>
        )}

        <TouchableOpacity style={styles.backButton} onPress={handleBack}>
          <Text style={styles.backText}>BACK</Text>
        </TouchableOpacity>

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
    fontSize: 42,
    fontWeight: '900',
    color: '#00e5a0',
    letterSpacing: 8,
    marginBottom: 50,
    textShadowColor: 'rgba(0, 229, 160, 0.4)',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 20,
  },
  primaryButton: {
    backgroundColor: '#00e5a0',
    paddingHorizontal: 50,
    paddingVertical: 16,
    borderRadius: 8,
    marginBottom: 16,
    shadowColor: '#00e5a0',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 6,
  },
  primaryButtonText: {
    fontSize: 18,
    fontWeight: '800',
    color: '#0d1117',
    letterSpacing: 4,
  },
  outlineButton: {
    paddingHorizontal: 50,
    paddingVertical: 14,
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: '#00e5a0',
    marginBottom: 16,
  },
  outlineButtonText: {
    fontSize: 18,
    fontWeight: '800',
    color: '#00e5a0',
    letterSpacing: 4,
  },
  disabledButton: {
    opacity: 0.4,
  },
  codeContainer: {
    alignItems: 'center',
    marginBottom: 30,
  },
  codeLabel: {
    fontSize: 12,
    color: '#7d8590',
    letterSpacing: 3,
    fontFamily: 'Courier',
    marginBottom: 8,
  },
  codeValue: {
    fontSize: 56,
    fontWeight: '900',
    color: '#ffffff',
    letterSpacing: 16,
    fontFamily: 'Courier',
    marginBottom: 20,
  },
  waitingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 20,
  },
  waitingText: {
    fontSize: 14,
    color: '#7d8590',
    fontFamily: 'Courier',
  },
  inputLabel: {
    fontSize: 12,
    color: '#7d8590',
    letterSpacing: 3,
    fontFamily: 'Courier',
    marginBottom: 12,
  },
  codeInput: {
    fontSize: 40,
    fontWeight: '900',
    color: '#ffffff',
    letterSpacing: 16,
    fontFamily: 'Courier',
    textAlign: 'center',
    borderBottomWidth: 2,
    borderBottomColor: '#00e5a0',
    paddingVertical: 10,
    marginBottom: 30,
    minWidth: 220,
  },
  errorContainer: {
    alignItems: 'center',
    marginBottom: 16,
  },
  errorText: {
    fontSize: 14,
    color: '#ff2d55',
    fontFamily: 'Courier',
    textAlign: 'center',
    marginBottom: 12,
  },
  retryButton: {
    paddingHorizontal: 30,
    paddingVertical: 10,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#ff2d55',
  },
  retryText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#ff2d55',
    letterSpacing: 3,
  },
  backButton: {
    marginTop: 20,
    paddingHorizontal: 40,
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.12)',
  },
  backText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#7d8590',
    letterSpacing: 4,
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
