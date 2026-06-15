import React from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet,
  ActivityIndicator, TextInput,
} from 'react-native';
import { colors, spacing, radius, typography } from '../utils/theme';

// ─── Button ─────────────────────────────────────────────
export const Button = ({
  title, onPress, variant = 'primary', size = 'md',
  loading = false, disabled = false, style,
}) => {
  const isOutline = variant === 'outline';
  const isDanger = variant === 'danger';

  return (
    <TouchableOpacity
      style={[
        styles.button,
        styles[`button_${size}`],
        isOutline && styles.button_outline,
        isDanger && styles.button_danger,
        (disabled || loading) && styles.button_disabled,
        style,
      ]}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.8}
    >
      {loading
        ? <ActivityIndicator color={isOutline ? colors.primary : colors.text.onPrimary} size="small" />
        : <Text style={[styles.buttonText, isOutline && styles.buttonText_outline, isDanger && styles.buttonText_white]}>
            {title}
          </Text>
      }
    </TouchableOpacity>
  );
};

// ─── Card ────────────────────────────────────────────────
export const Card = ({ children, style, onPress }) => {
  if (onPress) {
    return (
      <TouchableOpacity style={[styles.card, style]} onPress={onPress} activeOpacity={0.9}>
        {children}
      </TouchableOpacity>
    );
  }
  return <View style={[styles.card, style]}>{children}</View>;
};

// ─── StatusBadge ─────────────────────────────────────────
export const StatusBadge = ({ status }) => {
  const statusMap = {
    AGUARDANDO: { label: 'Aguardando', color: colors.status.waiting },
    TRIAGEM: { label: 'Triagem', color: colors.status.triagem },
    ATENDIMENTO: { label: 'Atendimento', color: colors.status.atendimento },
    CONCLUIDO: { label: 'Concluído', color: colors.status.concluido },
    URGENTE: { label: 'Urgente', color: colors.status.urgente },
    PENDENTE: { label: 'Pendente', color: colors.status.waiting },
    LAUDADO: { label: 'Laudado', color: colors.status.concluido },
  };
  const s = statusMap[status] || { label: status, color: colors.text.muted };

  return (
    <View style={[styles.badge, { backgroundColor: s.color + '20', borderColor: s.color + '60' }]}>
      <View style={[styles.badgeDot, { backgroundColor: s.color }]} />
      <Text style={[styles.badgeText, { color: s.color }]}>{s.label}</Text>
    </View>
  );
};

// ─── Input ───────────────────────────────────────────────
export const Input = ({
  label, value, onChangeText, placeholder,
  secureTextEntry, keyboardType, multiline,
  numberOfLines, style, error,
}) => (
  <View style={[styles.inputWrapper, style]}>
    {label && <Text style={styles.inputLabel}>{label}</Text>}
    <TextInput
      style={[
        styles.input,
        multiline && { height: numberOfLines ? numberOfLines * 44 : 100, textAlignVertical: 'top' },
        error && styles.input_error,
      ]}
      value={value}
      onChangeText={onChangeText}
      placeholder={placeholder}
      placeholderTextColor={colors.text.muted}
      secureTextEntry={secureTextEntry}
      keyboardType={keyboardType}
      multiline={multiline}
      numberOfLines={numberOfLines}
    />
    {error && <Text style={styles.inputError}>{error}</Text>}
  </View>
);

// ─── SectionHeader ───────────────────────────────────────
export const SectionHeader = ({ title, subtitle, action }) => (
  <View style={styles.sectionHeader}>
    <View style={{ flex: 1 }}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {subtitle && <Text style={styles.sectionSubtitle}>{subtitle}</Text>}
    </View>
    {action}
  </View>
);

// ─── Empty State ─────────────────────────────────────────
export const EmptyState = ({ icon, title, subtitle }) => (
  <View style={styles.emptyState}>
    <Text style={styles.emptyIcon}>{icon}</Text>
    <Text style={styles.emptyTitle}>{title}</Text>
    {subtitle && <Text style={styles.emptySubtitle}>{subtitle}</Text>}
  </View>
);

// ─── Styles ──────────────────────────────────────────────
const styles = StyleSheet.create({
  button: {
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
  },
  button_sm: { paddingVertical: spacing.sm, paddingHorizontal: spacing.md },
  button_md: { paddingVertical: 14, paddingHorizontal: spacing.lg },
  button_lg: { paddingVertical: 18, paddingHorizontal: spacing.xl },
  button_outline: {
    backgroundColor: 'transparent',
    borderWidth: 1.5,
    borderColor: colors.primary,
  },
  button_danger: { backgroundColor: colors.error },
  button_disabled: { opacity: 0.5 },
  buttonText: {
    ...typography.body,
    fontWeight: '600',
    color: colors.text.onPrimary,
  },
  buttonText_outline: { color: colors.primary },
  buttonText_white: { color: colors.text.onPrimary },

  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.md,
    marginBottom: spacing.sm,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
    borderWidth: 1,
    borderColor: colors.border,
  },

  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
    borderRadius: radius.full,
    borderWidth: 1,
    alignSelf: 'flex-start',
    gap: 4,
  },
  badgeDot: { width: 6, height: 6, borderRadius: 3 },
  badgeText: { ...typography.caption, fontWeight: '600' },

  inputWrapper: { marginBottom: spacing.md },
  inputLabel: {
    ...typography.label,
    color: colors.text.secondary,
    marginBottom: spacing.xs,
    textTransform: 'uppercase',
  },
  input: {
    backgroundColor: colors.background,
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: 12,
    ...typography.body,
    color: colors.text.primary,
  },
  input_error: { borderColor: colors.error },
  inputError: { ...typography.bodySmall, color: colors.error, marginTop: 4 },

  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
    marginTop: spacing.lg,
  },
  sectionTitle: { ...typography.h3, color: colors.text.primary },
  sectionSubtitle: { ...typography.bodySmall, color: colors.text.muted, marginTop: 2 },

  emptyState: {
    alignItems: 'center',
    paddingVertical: spacing.xxl,
  },
  emptyIcon: { fontSize: 48, marginBottom: spacing.md },
  emptyTitle: { ...typography.h3, color: colors.text.secondary, marginBottom: spacing.xs },
  emptySubtitle: { ...typography.body, color: colors.text.muted, textAlign: 'center' },
});
