import React, { useState, useEffect, useCallback } from 'react';
import {
  View, Text, StyleSheet, FlatList,
  TouchableOpacity, Alert, SafeAreaView,
  RefreshControl, Modal, ScrollView,
} from 'react-native';
import { recepcaoService } from '../services/api';
import { Card, StatusBadge, Button, Input, SectionHeader, EmptyState } from '../components';
import { colors, spacing, radius, typography } from '../utils/theme';

// Mock data for demo
const MOCK_FILA = [
  { id: 1, paciente: 'Maria da Silva', hora: '08:15', status: 'AGUARDANDO', convenio: 'Unimed', prioridade: false },
  { id: 2, paciente: 'João Carlos Neto', hora: '08:30', status: 'TRIAGEM', convenio: 'SUS', prioridade: true },
  { id: 3, paciente: 'Ana Paula Souza', hora: '08:45', status: 'ATENDIMENTO', convenio: 'Bradesco Saúde', prioridade: false },
  { id: 4, paciente: 'Carlos Eduardo Lima', hora: '09:00', status: 'AGUARDANDO', convenio: 'SUS', prioridade: false },
  { id: 5, paciente: 'Fernanda Costa', hora: '09:20', status: 'CONCLUIDO', convenio: 'Amil', prioridade: false },
];

const MOCK_AGENDAMENTOS = [
  { id: 1, paciente: 'Roberto Martins', hora: '10:00', medico: 'Dr. André Souza', especialidade: 'Clínico Geral', status: 'CONFIRMADO' },
  { id: 2, paciente: 'Lucia Ferreira', hora: '10:30', medico: 'Dra. Clara Lima', especialidade: 'Pediatria', status: 'CONFIRMADO' },
  { id: 3, paciente: 'Paulo Henrique', hora: '11:00', medico: 'Dr. André Souza', especialidade: 'Clínico Geral', status: 'PENDENTE' },
];

export default function RecepcaoScreen({ navigation }) {
  const [tab, setTab] = useState('fila');
  const [fila, setFila] = useState(MOCK_FILA);
  const [agendamentos, setAgendamentos] = useState(MOCK_AGENDAMENTOS);
  const [refreshing, setRefreshing] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [form, setForm] = useState({ paciente: '', convenio: '', medico: '' });

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    // Simulate refresh
    await new Promise(r => setTimeout(r, 1000));
    setRefreshing(false);
  }, []);

  const registrarChegada = () => {
    if (!form.paciente) { Alert.alert('Atenção', 'Informe o nome do paciente.'); return; }
    const nova = {
      id: Date.now(),
      paciente: form.paciente,
      hora: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
      status: 'AGUARDANDO',
      convenio: form.convenio || 'SUS',
      prioridade: false,
    };
    setFila(prev => [nova, ...prev]);
    setModalVisible(false);
    setForm({ paciente: '', convenio: '', medico: '' });
    Alert.alert('✅ Chegada registrada', `${nova.paciente} foi adicionado à fila.`);
  };

  const atualizarStatus = (item, novoStatus) => {
    setFila(prev => prev.map(p => p.id === item.id ? { ...p, status: novoStatus } : p));
  };

  const renderFilaItem = ({ item }) => (
    <Card style={item.prioridade ? styles.cardUrgente : null}>
      <View style={styles.filaItemHeader}>
        <View style={{ flex: 1 }}>
          <View style={styles.row}>
            {item.prioridade && <Text style={styles.urgenteBadge}>🚨 URGENTE</Text>}
            <Text style={styles.pacienteNome}>{item.paciente}</Text>
          </View>
          <Text style={styles.filaInfo}>Chegada: {item.hora} · {item.convenio}</Text>
        </View>
        <StatusBadge status={item.status} />
      </View>
      {item.status === 'AGUARDANDO' && (
        <View style={styles.acoes}>
          <Button
            title="Chamar Triagem"
            size="sm"
            onPress={() => atualizarStatus(item, 'TRIAGEM')}
            style={{ flex: 1 }}
          />
          <Button
            title="Urgente"
            size="sm"
            variant="danger"
            onPress={() => setFila(prev => prev.map(p => p.id === item.id ? { ...p, prioridade: true, status: 'TRIAGEM' } : p))}
            style={{ flex: 1 }}
          />
        </View>
      )}
    </Card>
  );

  const renderAgendamento = ({ item }) => (
    <Card>
      <View style={styles.filaItemHeader}>
        <View style={{ flex: 1 }}>
          <Text style={styles.pacienteNome}>{item.paciente}</Text>
          <Text style={styles.filaInfo}>{item.hora} · {item.medico}</Text>
          <Text style={styles.especialidade}>{item.especialidade}</Text>
        </View>
        <StatusBadge status={item.status} />
      </View>
    </Card>
  );

  return (
    <SafeAreaView style={styles.safe}>
      {/* Tabs */}
      <View style={styles.tabs}>
        {[
          { key: 'fila', label: `Fila (${fila.filter(f => f.status !== 'CONCLUIDO').length})` },
          { key: 'agendamentos', label: `Agenda (${agendamentos.length})` },
        ].map(t => (
          <TouchableOpacity
            key={t.key}
            style={[styles.tab, tab === t.key && styles.tab_active]}
            onPress={() => setTab(t.key)}
          >
            <Text style={[styles.tabText, tab === t.key && styles.tabText_active]}>{t.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {tab === 'fila' ? (
        <FlatList
          data={fila}
          keyExtractor={i => String(i.id)}
          renderItem={renderFilaItem}
          contentContainerStyle={styles.list}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
          ListHeaderComponent={
            <Button
              title="+ Registrar Chegada"
              onPress={() => setModalVisible(true)}
              style={{ marginBottom: spacing.md }}
            />
          }
          ListEmptyComponent={<EmptyState icon="🗂️" title="Fila vazia" subtitle="Nenhum paciente aguardando" />}
        />
      ) : (
        <FlatList
          data={agendamentos}
          keyExtractor={i => String(i.id)}
          renderItem={renderAgendamento}
          contentContainerStyle={styles.list}
          ListEmptyComponent={<EmptyState icon="📅" title="Sem agendamentos" subtitle="Nenhuma consulta agendada para hoje" />}
        />
      )}

      {/* Modal: Registrar Chegada */}
      <Modal visible={modalVisible} animationType="slide" presentationStyle="pageSheet">
        <SafeAreaView style={styles.modal}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Registrar Chegada</Text>
            <TouchableOpacity onPress={() => setModalVisible(false)}>
              <Text style={styles.modalClose}>Cancelar</Text>
            </TouchableOpacity>
          </View>
          <ScrollView contentContainerStyle={styles.modalBody}>
            <Input
              label="Nome do Paciente"
              value={form.paciente}
              onChangeText={v => setForm(p => ({ ...p, paciente: v }))}
              placeholder="Nome completo"
            />
            <Input
              label="Convênio"
              value={form.convenio}
              onChangeText={v => setForm(p => ({ ...p, convenio: v }))}
              placeholder="SUS, Unimed, Bradesco..."
            />
            <Input
              label="Médico Responsável (opcional)"
              value={form.medico}
              onChangeText={v => setForm(p => ({ ...p, medico: v }))}
              placeholder="Dr. Nome do médico"
            />
            <Button title="Confirmar Chegada" onPress={registrarChegada} size="lg" />
          </ScrollView>
        </SafeAreaView>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  tabs: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    padding: spacing.xs,
    marginHorizontal: spacing.md,
    marginTop: spacing.sm,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  tab: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: radius.md,
  },
  tab_active: { backgroundColor: colors.primary },
  tabText: { ...typography.body, fontWeight: '600', color: colors.text.muted },
  tabText_active: { color: colors.text.onPrimary },

  list: { padding: spacing.md },

  filaItemHeader: { flexDirection: 'row', alignItems: 'flex-start', gap: spacing.sm },
  row: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: 4 },
  pacienteNome: { ...typography.body, fontWeight: '700', color: colors.text.primary },
  filaInfo: { ...typography.bodySmall, color: colors.text.muted, marginTop: 2 },
  especialidade: { ...typography.bodySmall, color: colors.primary, marginTop: 2 },
  urgenteBadge: {
    ...typography.caption,
    color: colors.error,
    fontWeight: '700',
    backgroundColor: colors.error + '15',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: radius.sm,
  },
  cardUrgente: {
    borderColor: colors.error + '60',
    borderWidth: 1.5,
    backgroundColor: colors.error + '05',
  },
  acoes: { flexDirection: 'row', gap: spacing.sm, marginTop: spacing.sm },

  modal: { flex: 1, backgroundColor: colors.background },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    backgroundColor: colors.surface,
  },
  modalTitle: { ...typography.h3, color: colors.text.primary },
  modalClose: { ...typography.body, color: colors.primary, fontWeight: '600' },
  modalBody: { padding: spacing.md },
});
