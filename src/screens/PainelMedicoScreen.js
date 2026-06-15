import React, { useState } from 'react';
import {
  View, Text, StyleSheet, FlatList,
  SafeAreaView, Modal, ScrollView,
  Alert, TouchableOpacity,
} from 'react-native';
import { Card, StatusBadge, Button, Input, EmptyState } from '../components';
import { colors, spacing, radius, typography } from '../utils/theme';

const MOCK_PACIENTES = [
  {
    id: 1,
    paciente: 'Ana Paula Souza',
    idade: 28,
    convenio: 'Bradesco Saúde',
    queixa: 'Dor de cabeça intensa há 2 dias',
    classificacao: 'AMARELO',
    historico: [
      { data: '10/05/2024', descricao: 'Consulta de rotina. Pressão arterial 120/80.' },
      { data: '15/01/2024', descricao: 'Sinusite aguda. Prescrito amoxicilina.' },
    ],
  },
  {
    id: 2,
    paciente: 'Roberto Alves',
    idade: 55,
    convenio: 'SUS',
    queixa: 'Dor no peito ao esforço',
    classificacao: 'VERMELHO',
    historico: [
      { data: '01/06/2024', descricao: 'HAS e DM2 em acompanhamento.' },
    ],
  },
  {
    id: 3,
    paciente: 'Beatriz Gonçalves',
    idade: 40,
    convenio: 'Unimed',
    queixa: 'Retorno pós-cirúrgico',
    classificacao: 'VERDE',
    historico: [],
  },
];

const classColors = {
  VERMELHO: colors.error,
  AMARELO: colors.warning,
  VERDE: colors.success,
  AZUL: colors.info,
};

export default function PainelMedicoScreen() {
  const [pacientes, setPacientes] = useState(MOCK_PACIENTES);
  const [selecionado, setSelecionado] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [modalExame, setModalExame] = useState(false);
  const [consulta, setConsulta] = useState({ anamnese: '', diagnostico: '', prescricao: '', observacoes: '' });
  const [pedidoExame, setPedidoExame] = useState({ tipo: '', descricao: '' });

  const abrirProntuario = (p) => {
    setSelecionado(p);
    setConsulta({ anamnese: '', diagnostico: '', prescricao: '', observacoes: '' });
    setModalVisible(true);
  };

  const finalizarConsulta = () => {
    if (!consulta.diagnostico) {
      Alert.alert('Atenção', 'Informe o diagnóstico antes de finalizar.');
      return;
    }
    setPacientes(prev => prev.filter(p => p.id !== selecionado.id));
    setModalVisible(false);
    Alert.alert('✅ Consulta finalizada', `Prontuário de ${selecionado.paciente} atualizado.`);
  };

  const emitirExame = () => {
    if (!pedidoExame.tipo) {
      Alert.alert('Atenção', 'Informe o tipo de exame.');
      return;
    }
    setModalExame(false);
    Alert.alert('📋 Pedido emitido', `Exame ${pedidoExame.tipo} solicitado para ${selecionado?.paciente}.`);
  };

  const renderItem = ({ item }) => {
    const cor = classColors[item.classificacao] || colors.text.muted;
    return (
      <Card onPress={() => abrirProntuario(item)}>
        <View style={styles.row}>
          <View style={[styles.classIndicator, { backgroundColor: cor }]} />
          <View style={{ flex: 1 }}>
            <Text style={styles.nome}>{item.paciente}</Text>
            <Text style={styles.info}>{item.idade} anos · {item.convenio}</Text>
            <Text style={styles.queixa} numberOfLines={2}>{item.queixa}</Text>
          </View>
          <Text style={styles.chevron}>›</Text>
        </View>
      </Card>
    );
  };

  return (
    <SafeAreaView style={styles.safe}>
      <FlatList
        data={pacientes}
        keyExtractor={i => String(i.id)}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        ListHeaderComponent={
          <Text style={styles.headerInfo}>
            {pacientes.length} paciente{pacientes.length !== 1 ? 's' : ''} na sua fila
          </Text>
        }
        ListEmptyComponent={
          <EmptyState icon="👨‍⚕️" title="Fila vazia" subtitle="Nenhum paciente aguardando atendimento" />
        }
      />

      {/* Modal Prontuário */}
      <Modal visible={modalVisible} animationType="slide" presentationStyle="pageSheet">
        <SafeAreaView style={styles.safe}>
          <View style={styles.modalHeader}>
            <View>
              <Text style={styles.modalTitle}>{selecionado?.paciente}</Text>
              <Text style={styles.modalSub}>{selecionado?.idade} anos · {selecionado?.convenio}</Text>
            </View>
            <TouchableOpacity onPress={() => setModalVisible(false)}>
              <Text style={styles.fechar}>Fechar</Text>
            </TouchableOpacity>
          </View>

          <ScrollView contentContainerStyle={styles.modalBody}>
            {/* Queixa */}
            <View style={styles.queixaBox}>
              <Text style={styles.secTitle}>🗣 Queixa Principal</Text>
              <Text style={styles.queixaText}>{selecionado?.queixa}</Text>
            </View>

            {/* Histórico */}
            {selecionado?.historico?.length > 0 && (
              <View>
                <Text style={styles.secTitle}>📋 Histórico de Consultas</Text>
                {selecionado.historico.map((h, idx) => (
                  <View key={idx} style={styles.histItem}>
                    <Text style={styles.histData}>{h.data}</Text>
                    <Text style={styles.histDesc}>{h.descricao}</Text>
                  </View>
                ))}
              </View>
            )}

            {/* Registrar Consulta */}
            <Text style={styles.secTitle}>✍️ Registro da Consulta</Text>

            <Input
              label="Anamnese"
              value={consulta.anamnese}
              onChangeText={v => setConsulta(p => ({ ...p, anamnese: v }))}
              placeholder="Histórico e relato do paciente..."
              multiline numberOfLines={3}
            />
            <Input
              label="Diagnóstico *"
              value={consulta.diagnostico}
              onChangeText={v => setConsulta(p => ({ ...p, diagnostico: v }))}
              placeholder="CID e diagnóstico clínico..."
              multiline numberOfLines={2}
            />
            <Input
              label="Prescrição"
              value={consulta.prescricao}
              onChangeText={v => setConsulta(p => ({ ...p, prescricao: v }))}
              placeholder="Medicamentos e posologia..."
              multiline numberOfLines={3}
            />
            <Input
              label="Observações"
              value={consulta.observacoes}
              onChangeText={v => setConsulta(p => ({ ...p, observacoes: v }))}
              placeholder="Retorno, encaminhamentos..."
              multiline numberOfLines={2}
            />

            <View style={styles.acoes}>
              <Button
                title="📋 Solicitar Exame"
                variant="outline"
                onPress={() => setModalExame(true)}
                style={{ flex: 1 }}
              />
              <Button
                title="✅ Finalizar"
                onPress={finalizarConsulta}
                style={{ flex: 1 }}
              />
            </View>
          </ScrollView>
        </SafeAreaView>
      </Modal>

      {/* Modal Pedido de Exame */}
      <Modal visible={modalExame} animationType="slide" presentationStyle="formSheet">
        <SafeAreaView style={[styles.safe, { padding: spacing.md }]}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Solicitar Exame</Text>
            <TouchableOpacity onPress={() => setModalExame(false)}>
              <Text style={styles.fechar}>Cancelar</Text>
            </TouchableOpacity>
          </View>
          <Input
            label="Tipo de Exame"
            value={pedidoExame.tipo}
            onChangeText={v => setPedidoExame(p => ({ ...p, tipo: v }))}
            placeholder="Hemograma, ECG, Raio-X..."
          />
          <Input
            label="Indicação / Observação"
            value={pedidoExame.descricao}
            onChangeText={v => setPedidoExame(p => ({ ...p, descricao: v }))}
            placeholder="Justificativa clínica..."
            multiline numberOfLines={3}
          />
          <Button title="Emitir Pedido" onPress={emitirExame} size="lg" />
        </SafeAreaView>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  list: { padding: spacing.md },
  headerInfo: { ...typography.body, color: colors.text.secondary, marginBottom: spacing.md },

  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  classIndicator: { width: 4, height: '100%', borderRadius: 2, minHeight: 60 },
  nome: { ...typography.body, fontWeight: '700', color: colors.text.primary },
  info: { ...typography.bodySmall, color: colors.text.muted, marginTop: 2 },
  queixa: { ...typography.bodySmall, color: colors.text.secondary, marginTop: 4, fontStyle: 'italic' },
  chevron: { fontSize: 24, color: colors.text.muted },

  modalHeader: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start',
    padding: spacing.md, borderBottomWidth: 1, borderBottomColor: colors.border,
    backgroundColor: colors.surface,
  },
  modalTitle: { ...typography.h3, color: colors.text.primary },
  modalSub: { ...typography.bodySmall, color: colors.text.muted, marginTop: 2 },
  fechar: { ...typography.body, color: colors.primary, fontWeight: '600' },
  modalBody: { padding: spacing.md },

  queixaBox: {
    backgroundColor: colors.primary + '10',
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.md,
    borderLeftWidth: 3,
    borderLeftColor: colors.primary,
  },
  queixaText: { ...typography.body, color: colors.text.primary },

  secTitle: {
    ...typography.body, fontWeight: '700', color: colors.text.primary,
    marginBottom: spacing.sm, marginTop: spacing.md,
  },

  histItem: {
    paddingLeft: spacing.md,
    paddingBottom: spacing.sm,
    borderLeftWidth: 2,
    borderLeftColor: colors.border,
    marginBottom: spacing.xs,
  },
  histData: { ...typography.caption, color: colors.text.muted, fontWeight: '700', textTransform: 'uppercase' },
  histDesc: { ...typography.bodySmall, color: colors.text.secondary, marginTop: 2 },

  acoes: { flexDirection: 'row', gap: spacing.sm, marginTop: spacing.md },
});
