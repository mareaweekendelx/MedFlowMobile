import React, { useState } from 'react';
import {
  View, Text, StyleSheet, KeyboardAvoidingView,
  Platform, ScrollView, Alert, Image,
} from 'react-native';
import { useAuth } from '../context/AuthContext';
import { authService } from '../services/api';
import { Button, Input } from '../components';
import { colors, spacing, radius, typography } from '../utils/theme';

export default function LoginScreen() {
  const { login } = useAuth();
  const [email, setEmail] = useState('admin@medflow.com');
  const [senha, setSenha] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !senha) {
      Alert.alert('Atenção', 'Preencha e-mail e senha para continuar.');
      return;
    }
    setLoading(true);
    try {
      const { data } = await authService.login(email, senha);
      await login(data.usuario, data.token);
    } catch (err) {
      // For demo purposes — simulate login without backend
      if (email === 'admin@medflow.com') {
        const mockUser = {
          id: 1,
          nome: 'Administrador',
          email,
          perfil: 'ADMIN',
        };
        await login(mockUser, 'demo-token-123');
      } else {
        Alert.alert('Erro', 'Credenciais inválidas. Verifique e tente novamente.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.logoBox}>
            <Text style={styles.logoIcon}>🏥</Text>
          </View>
          <Text style={styles.logoText}>MedFlow</Text>
          <Text style={styles.tagline}>Sistema de Gestão Clínica</Text>
        </View>

        {/* Form */}
        <View style={styles.form}>
          <Text style={styles.formTitle}>Entrar</Text>
          <Text style={styles.formSubtitle}>
            Acesse com suas credenciais institucionais
          </Text>

          <Input
            label="E-mail"
            value={email}
            onChangeText={setEmail}
            placeholder="seu@email.com"
            keyboardType="email-address"
          />
          <Input
            label="Senha"
            value={senha}
            onChangeText={setSenha}
            placeholder="••••••••"
            secureTextEntry
          />

          <Button
            title="Acessar Sistema"
            onPress={handleLogin}
            loading={loading}
            size="lg"
            style={{ marginTop: spacing.sm }}
          />
        </View>

        {/* Footer hint */}
        <View style={styles.hint}>
          <Text style={styles.hintText}>🔒 Acesso restrito a profissionais autorizados</Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.primary },
  scroll: { flexGrow: 1, paddingHorizontal: spacing.lg, paddingTop: spacing.xxl * 1.5 },

  header: { alignItems: 'center', marginBottom: spacing.xl },
  logoBox: {
    width: 80, height: 80,
    borderRadius: radius.xl,
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center', justifyContent: 'center',
    marginBottom: spacing.md,
  },
  logoIcon: { fontSize: 40 },
  logoText: {
    fontSize: 36, fontWeight: '800',
    color: colors.text.onPrimary,
    letterSpacing: -1,
  },
  tagline: {
    ...typography.body,
    color: 'rgba(255,255,255,0.7)',
    marginTop: 4,
  },

  form: {
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    padding: spacing.lg,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 24,
    elevation: 8,
  },
  formTitle: { ...typography.h2, color: colors.text.primary, marginBottom: 4 },
  formSubtitle: { ...typography.body, color: colors.text.muted, marginBottom: spacing.lg },

  hint: { alignItems: 'center', marginTop: spacing.xl, paddingBottom: spacing.xl },
  hintText: { ...typography.bodySmall, color: 'rgba(255,255,255,0.6)' },
});
