import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { useAuth } from '../context/AuthContext';
import { LinearGradient } from 'expo-linear-gradient';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<'student' | 'coordinator'>('student');
  const { login } = useAuth();
  const router = useRouter();

  const handleLogin = () => {
    login(role);
    router.replace('/(tabs)/profile');
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <LinearGradient
        colors={['#181818', '#050505']}
        style={StyleSheet.absoluteFill}
      />
      
      <View style={styles.cardWrapper}>
        <LinearGradient
          colors={['#2a2a2a', '#111111']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.cardBackground}
        >
          {/* Inner Bevel Highlight */}
          <View style={styles.innerBevel}>
            
            <View style={styles.header}>
              <Text style={styles.title}>Smart Student Connect</Text>
              <Text style={styles.subtitle}>System Access</Text>
            </View>
            
            <View style={styles.toggleContainer}>
              <Pressable 
                style={[styles.toggleButton, role === 'student' && styles.toggleButtonActive]}
                onPress={() => setRole('student')}
              >
                <Text style={[styles.toggleText, role === 'student' && styles.toggleTextActive]}>STUDENT</Text>
              </Pressable>
              <Pressable 
                style={[styles.toggleButton, role === 'coordinator' && styles.toggleButtonActive]}
                onPress={() => setRole('coordinator')}
              >
                <Text style={[styles.toggleText, role === 'coordinator' && styles.toggleTextActive]}>COORDINATOR</Text>
              </Pressable>
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>Email Address</Text>
              <View style={styles.inputWrapper}>
                <TextInput
                  style={styles.input}
                  placeholder={role === 'student' ? "student@university.edu" : "coord@university.edu"}
                  placeholderTextColor="#555"
                  value={email}
                  onChangeText={setEmail}
                  autoCapitalize="none"
                  keyboardType="email-address"
                />
              </View>
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>Secure Password</Text>
              <View style={styles.inputWrapper}>
                <TextInput
                  style={styles.input}
                  placeholder="Enter your password"
                  placeholderTextColor="#555"
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry
                />
              </View>
            </View>

            <TouchableOpacity activeOpacity={0.7} onPress={handleLogin} style={styles.buttonWrapper}>
              <LinearGradient
                colors={['#e6c27a', '#b8860b', '#8b6508']}
                locations={[0, 0.5, 1]}
                start={{ x: 0, y: 0 }}
                end={{ x: 0, y: 1 }}
                style={styles.buttonGradient}
              >
                <View style={styles.buttonInnerBevel}>
                  <Text style={styles.buttonText}>AUTHENTICATE</Text>
                </View>
              </LinearGradient>
            </TouchableOpacity>
            
          </View>
        </LinearGradient>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  cardWrapper: {
    width: '100%',
    maxWidth: 420,
    borderRadius: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 25 },
    shadowOpacity: 0.8,
    shadowRadius: 30,
    elevation: 20,
  },
  cardBackground: {
    borderRadius: 24,
    padding: 2,
  },
  innerBevel: {
    backgroundColor: '#181818',
    borderRadius: 22,
    padding: 32,
    borderTopWidth: 1,
    borderLeftWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    borderBottomWidth: 1,
    borderRightWidth: 1,
    borderBottomColor: 'rgba(0, 0, 0, 0.8)',
    borderRightColor: 'rgba(0, 0, 0, 0.8)',
  },
  header: {
    alignItems: 'center',
    marginBottom: 32,
  },
  title: {
    fontSize: 26,
    fontWeight: '900',
    color: '#d4af37',
    textShadowColor: 'rgba(212, 175, 55, 0.3)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 8,
    letterSpacing: 1,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    color: '#888',
    textTransform: 'uppercase',
    letterSpacing: 2,
    marginTop: 8,
    fontWeight: '600',
  },
  toggleContainer: {
    flexDirection: 'row',
    backgroundColor: '#0a0a0a',
    borderRadius: 12,
    padding: 6,
    marginBottom: 32,
    borderTopWidth: 2,
    borderLeftWidth: 2,
    borderColor: '#000',
    shadowColor: '#333',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.5,
    shadowRadius: 0,
  },
  toggleButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  toggleButtonActive: {
    backgroundColor: '#1f1f1f',
    borderTopWidth: 1,
    borderLeftWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.4)',
    borderBottomWidth: 1,
    borderRightWidth: 1,
    borderBottomColor: '#000',
    borderRightColor: '#000',
    shadowColor: '#d4af37',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
  },
  toggleText: {
    color: '#444',
    fontWeight: '800',
    fontSize: 12,
    letterSpacing: 1,
  },
  toggleTextActive: {
    color: '#d4af37',
    textShadowColor: 'rgba(212, 175, 55, 0.5)',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 8,
  },
  inputContainer: {
    marginBottom: 24,
  },
  label: {
    fontSize: 12,
    fontWeight: '700',
    color: '#aaa',
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginLeft: 4,
  },
  inputWrapper: {
    backgroundColor: '#0a0a0a',
    borderRadius: 12,
    borderTopWidth: 2,
    borderLeftWidth: 2,
    borderColor: '#000',
    shadowColor: '#222',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 1,
    shadowRadius: 0,
  },
  input: {
    padding: 16,
    fontSize: 16,
    color: '#fff',
    ...(Platform.OS === 'web' ? { outlineStyle: 'none' } : {}),
  },
  buttonWrapper: {
    marginTop: 16,
    shadowColor: '#d4af37',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 20,
    elevation: 8,
    borderRadius: 12,
  },
  buttonGradient: {
    borderRadius: 12,
    padding: 2,
  },
  buttonInnerBevel: {
    backgroundColor: 'transparent',
    paddingVertical: 16,
    alignItems: 'center',
    borderRadius: 10,
    borderTopWidth: 1,
    borderColor: 'rgba(255,255,255,0.7)',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.5)',
  },
  buttonText: {
    color: '#111',
    fontSize: 16,
    fontWeight: '900',
    letterSpacing: 2,
    textShadowColor: 'rgba(255,255,255,0.4)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 0,
  },
});
