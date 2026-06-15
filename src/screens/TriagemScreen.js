import React, { useState } from 'react';
import {
  View, Text, StyleSheet, FlatList,
  SafeAreaView, Modal, ScrollView,
  Alert, TouchableOpacity,
} from 'react-native';
import { Card, StatusBadge, Button, Input, EmptyState } from '../components';
import { colors, spacing, radius, typography } from '../utils/theme';

const MOCK_PENDENTES = [
  { id: 1, paciente: 'João Carlos Neto', idade: 45, chegada: '08:30', convenio: 'SUS', prioridade: true },
  { id: 2, paciente: 'Maria da Silva', idade: 32, chegada: '08:15', convenio: 'Unimed', prioridade: false },
  { id: 3, paciente: 'Carlos Eduardo Lima', idade: 67, chegada: '09:00', convenio: 'SUS', prioridade: false },
];

const CLASSIFICACOES = [
  { label: '🔴 Vermelha – Emergência', value: 'VERMELHO', color: '#EF4444' },
  { label: '🟡 Amarela – Urgente', value: 'AMARELO', color: '#F59E0B' },
  { label: '🟢 Verde – Pouco Urgente', value: 'VERDE', color: '#10B981' },
  { label: '🔵 Azul – Não Urgente', value: 'AZUL', color: '#3B82F6' },
];

const CAMPO_INICIAL = {
  pa_sistolica: '', pa_diastolica: '',
  frequencia_cardiaca: '', temperatura: '',
  saturacao: '', peso: '', altura: '',
  queixa_principal: '', classificacao: '',
};

export default function TriagemScreen() {
  const [pendentes, setPendentes] = useState(MOCK_PENDENTES);
  const [selecionado, setSelecionado] = useState(null);
  const [form, setForm] = useState(CAMPO_INICIAL);
  const [modalVisible, setModalVisible] = useState(false);

  const abrirTriagem = (paciente) => {
    setSelecionado(paciente);
    setForm(CAMPO_INICIAL);
    setModalVisible(true);
  };

  const salvarTriagem = () => {
    if (!form.queixa_principal || !form.classificacao) {
      Alert.alert('Atenção', 'Informe a queixa principal e a classificação de risco.');
      return;
    }
    setPendentes(prev => prev.filter(p => p.id !== selecionado.id));
    setModalVisible(false);
    Alert.alert('✅ Triagem registrada', `${selecionado.paciente} foi encaminhado para atendimento.`);
  };

  const setField = (k, v) => setForm(prev => ({ ...prev, [k]: v }));

  const renderItem = ({ item }) => (
    <Card>
      <View style={styles.row}>
        <View style={{ flex: 1 }}>
          {item.prioridade && (
            <Text style={styles.urgente}>🚨 PRIORIDADE</Text>
          )}
          <Text style={styles.nome}>{item.paciente}</Text>
          <Text style={styles.info}>{item.idade} anos · Chegada: {item.chegada}</Text>
          <Text style={styles.convenio}>{item.convenio}</Text>
        </View>
        <Button title="Iniciar" size="sm" onPress={() => abrirTriagem(item)} />
      </View>
    </Card>
  );

  return (
    <SafeAreaView style={styles.safe}>
      <FlatList
        data={pendentes}
        keyExtractor={i => String(i.id)}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={styles.headerTitle}>
              {pendentes.length} paciente{pendentes.length !== 1 ? 's' : ''} aguardando triagem
            </Text>
          </View>
        }
        ListEmptyComponent={
          <EmptyState icon="✅" title="Triagem em dia" subtitle="Nenhum paciente pendente de triagem" />
        }
      />

      {/* Modal de Triagem */}
      <Modal visible={modalVisible} animationType="slide" presentationStyle="pageSheet">
        <SafeAreaView style={styles.safe}>
          <View style={styles.modalHeader}>
            <View>
              <Text style={styles.modalTitle}>Triagem</Text>
              <Text style={styles.modalSubtitle}>{selecionado?.paciente}</Text>
            </View>
            <TouchableOpacity onPress={() => setModalVisible(false)}>
              <Text style={styles.cancelar}>Cancelar</Text>
            </TouchableOpacity>
          </View>

          <ScrollView contentContainerStyle={styles.modalBody} keyboardShouldPersistTaps="handled">
            {/* Sinais Vitais */}
            <Text style={styles.secTitle}>📊 Sinais Vitais</Text>

            <View style={styles.gridRow}>
              <View style={styles.gridCell}>
                <Input
                  label="P.A. Sistólica"
                  value={form.pa_sistolica}
                  onChangeText={v => setField('pa_sistolica', v)}
                  placeholder="mmHg"
                  keyboardType="numeric"
                />
              </View>
              <View style={styles.gridCell}>
                <Input
                  label="P.A. Diastólica"
                  value={form.pa_diastolica}
                  onChangeText={v => setField('pa_diastolica', v)}
                  placeholder="mmHg"
                  keyboardType="numeric"
                />
              </View>
            </View>

            <View style={styles.gridRow}>
              <View style={styles.gridCell}>
                <Input
                  label="Freq. Cardíaca"
                  value={form.frequencia_cardiaca}
                  onChangeText={v => setField('frequencia_cardiaca', v)}
                  placeholder="bpm"
                  keyboardType="numeric"
                />
              </View>
              <View style={styles.gridCell}>
                <Input
                  label="Temperatura"
                  value={form.temperatura}
                  onChangeText={v => setField('temperatura', v)}
                  placeholder="°C"
                  keyboardType="decimal-pad"
                />
              </View>
            </View>

            <View style={styles.gridRow}>
              <View style={styles.gridCell}>
                <Input
                  label="Saturação O₂"
                  value={form.saturacao}
                  onChangeText={v => setField('saturacao', v)}
                  placeholder="%"
                  keyboardType="numeric"
                />
              </View>
              <View style={styles.gridCell}>
                <Input
                  label="Peso (kg)"
                  value={form.peso}
                  onChangeText={v => setField('peso', v)}
                  placeholder="kg"
                  keyboardType="decimal-pad"
                />
              </View>
            </View>

            {/* Classificação de Risco */}
            <Text style={styles.secTitle}>🎯 Classificação de Risco</Text>
            <View style={styles.classificacoes}>
              {CLASSIFICACOES.map(c => (
                <TouchableOpacity
                  key={c.value}
                  style={[
                    styles.classBtn,
                    { borderColor: c.color },
                    form.classificacao === c.value && { backgroundColor: c.color },
                  ]}
                  onPress={() => setField('classificacao', c.value)}
                  activeOpacity={0.8}
                >
                  <Text style={[
                    styles.classBtnText,
                    form.classificacao === c.value && { color: '#FFF' },
                  ]}>{c.label}</Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* Queixa */}
            <Text style={styles.secTitle}>📝 Queixa Principal</Text>
            <Input
              value={form.queixa_principal}
              onChangeText={v => setField('queixa_principal', v)}
              placeholder="Descreva a queixa do paciente..."
              multiline
              numberOfLines={3}
            />

            <Button
              title="Salvar Triagem e Encaminhar"
              onPress={salvarTriagem}
              size="lg"
              style={{ marginTop: spacing.sm }}
            />
          </ScrollView>
        </SafeAreaView>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  list: { padding: spacing.md },
  header: { marginBottom: spacing.md },
  headerTitle: { ...typography.body, color: colors.text.secondary },

  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  urgente: {
    ...typography.caption, color: colors.error, fontWeight: '700',
    backgroundColor: colors.error + '15',
    paddingHorizontal: 6, paddingVertical: 2,
    borderRadius: radius.sm, alignSelf: 'flex-start',
    marginBottom: 4,
  },
  nome: { ...typography.body, fontWeight: '700', color: colors.text.primary },
  info: { ...typography.bodySmall, color: colors.text.muted, marginTop: 2 },
  convenio: { ...typography.bodySmall, color: colors.primary, marginTop: 2 },

  modalHeader: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start',
    padding: spacing.md, borderBottomWidth: 1, borderBottomColor: colors.border,
    backgroundColor: colors.surface,
  },
  modalTitle: { ...typography.h3, color: colors.text.primary },
  modalSubtitle: { ...typography.body, color: colors.text.muted, marginTop: 2 },
  cancelar: { ...typography.body, color: colors.primary, fontWeight: '600' },
  modalBody: { padding: spacing.md },

  secTitle: {
    ...typography.body, fontWeight: '700', color: colors.text.primary,
    marginBottom: spacing.sm, marginTop: spacing.md,
  },

  gridRow: { flexDirection: 'row', gap: spacing.sm },
  gridCell: { flex: 1 },

  classificacoes: { gap: spacing.xs, marginBottom: spacing.sm },
  classBtn: {
    padding: spacing.sm, borderRadius: radius.md,
    borderWidth: 2, backgroundColor: 'transparent',
  },
  classBtnText: { ...typography.body, fontWeight: '600', color: colors.text.primary },
});
