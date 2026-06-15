import React from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  TouchableOpacity, SafeAreaView,
} from 'react-native';
import { useAuth } from '../context/AuthContext';
import { colors, spacing, radius, typography } from '../utils/theme';

const ROTINAS = [
  {
    id: 'recepcao',
    icon: '🗂️',
    title: 'Recepção',
    subtitle: 'Fila e agendamentos',
    color: colors.status.waiting,
    route: 'Recepcao',
  },
  {
    id: 'triagem',
    icon: '🌡️',
    title: 'Triagem',
    subtitle: 'Sinais vitais e queixas',
    color: colors.status.triagem,
    route: 'Triagem',
  },
  {
    id: 'medico',
    icon: '👨‍⚕️',
    title: 'Painel Médico',
    subtitle: 'Prontuários e consultas',
    color: colors.status.atendimento,
    route: 'PainelMedico',
  },
  {
    id: 'sadt',
    icon: '🔬',
    title: 'SADT / Exames',
    subtitle: 'Laudos e resultados',
    color: colors.secondary,
    route: 'SADT',
  },
];

const STATS = [
  { label: 'Na fila', value: '12', icon: '👥' },
  { label: 'Em triagem', value: '3', icon: '🌡️' },
  { label: 'Em atendimento', value: '5', icon: '🩺' },
  { label: 'Concluídos hoje', value: '28', icon: '✅' },
];

export default function HomeScreen({ navigation }) {
  const { user, logout } = useAuth();

  const perfilLabel = {
    ADMIN: 'Administrador',
    MEDICO: 'Médico',
    RECEPCAO: 'Recepcionista',
    ENFERMEIRO: 'Enfermeiro(a)',
    TECNICO: 'Técnico de Lab.',
  }[user?.perfil] || user?.perfil;

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Olá, {user?.nome?.split(' ')[0]} 👋</Text>
            <Text style={styles.role}>{perfilLabel}</Text>
          </View>
          <TouchableOpacity style={styles.logoutBtn} onPress={logout}>
            <Text style={styles.logoutText}>Sair</Text>
          </TouchableOpacity>
        </View>

        {/* Date */}
        <Text style={styles.dateText}>
          {new Date().toLocaleDateString('pt-BR', {
            weekday: 'long', day: 'numeric', month: 'long',
          })}
        </Text>

        {/* Stats */}
        <View style={styles.statsGrid}>
          {STATS.map((s) => (
            <View key={s.label} style={styles.statCard}>
              <Text style={styles.statIcon}>{s.icon}</Text>
              <Text style={styles.statValue}>{s.value}</Text>
              <Text style={styles.statLabel}>{s.label}</Text>
            </View>
          ))}
        </View>

        {/* Rotinas */}
        <Text style={styles.sectionTitle}>Módulos do Sistema</Text>
        <View style={styles.rotinasGrid}>
          {ROTINAS.map((r) => (
            <TouchableOpacity
              key={r.id}
              style={styles.rotinaCard}
              onPress={() => navigation.navigate(r.route)}
              activeOpacity={0.85}
            >
              <View style={[styles.rotinaIconBox, { backgroundColor: r.color + '20' }]}>
                <Text style={styles.rotinaIcon}>{r.icon}</Text>
              </View>
              <Text style={styles.rotinaTitle}>{r.title}</Text>
              <Text style={styles.rotinaSubtitle}>{r.subtitle}</Text>
              <View style={[styles.rotinaBar, { backgroundColor: r.color }]} />
            </TouchableOpacity>
          ))}
        </View>

        {/* Quick notice */}
        <View style={styles.notice}>
          <Text style={styles.noticeText}>
            🟢 Sistema online · Última atualização às {new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  container: { flex: 1, paddingHorizontal: spacing.md },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: spacing.lg,
    marginBottom: spacing.xs,
  },
  greeting: { ...typography.h2, color: colors.text.primary },
  role: { ...typography.bodySmall, color: colors.text.muted, marginTop: 2 },
  logoutBtn: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    backgroundColor: colors.error + '15',
    borderRadius: radius.full,
  },
  logoutText: { ...typography.bodySmall, color: colors.error, fontWeight: '600' },

  dateText: {
    ...typography.body,
    color: colors.text.muted,
    textTransform: 'capitalize',
    marginBottom: spacing.lg,
  },

  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
  statCard: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
  },
  statIcon: { fontSize: 22, marginBottom: 4 },
  statValue: { ...typography.h2, color: colors.primary },
  statLabel: { ...typography.caption, color: colors.text.muted, marginTop: 2, textAlign: 'center' },

  sectionTitle: { ...typography.h3, color: colors.text.primary, marginBottom: spacing.md },

  rotinasGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
  rotinaCard: {
    width: '47.5%',
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  rotinaIconBox: {
    width: 44, height: 44,
    borderRadius: radius.md,
    alignItems: 'center', justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  rotinaIcon: { fontSize: 22 },
  rotinaTitle: { ...typography.body, fontWeight: '700', color: colors.text.primary },
  rotinaSubtitle: { ...typography.bodySmall, color: colors.text.muted, marginTop: 2 },
  rotinaBar: {
    position: 'absolute',
    bottom: 0, left: 0, right: 0,
    height: 3,
  },

  notice: {
    backgroundColor: colors.success + '15',
    borderRadius: radius.md,
    padding: spacing.sm,
    marginBottom: spacing.xl,
    alignItems: 'center',
  },
  noticeText: { ...typography.bodySmall, color: colors.success },
});
