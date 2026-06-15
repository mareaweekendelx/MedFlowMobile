import React, { useState } from 'react';
import {
  View, Text, StyleSheet, FlatList,
  SafeAreaView, Modal, ScrollView,
  Alert, TouchableOpacity,
} from 'react-native';
import { Card, StatusBadge, Button, Input, EmptyState } from '../components';
import { colors, spacing, radius, typography } from '../utils/theme';

const MOCK_PEDIDOS = [
  {
    id: 1,
    paciente: 'Maria da Silva',
    tipo: 'Hemograma Completo',
    medico: 'Dr. André Souza',
    data: '15/06/2024',
    status: 'PENDENTE',
    indicacao: 'Investigação de anemia',
  },
  {
    id: 2,
    paciente: 'Carlos Eduardo Lima',
    tipo: 'Eletrocardiograma (ECG)',
    medico: 'Dra. Clara Lima',
    data: '15/06/2024',
    status: 'PENDENTE',
    indicacao: 'Dor torácica',
  },
  {
    id: 3,
    paciente: 'Fernanda Costa',
    tipo: 'Raio-X Tórax',
    medico: 'Dr. André Souza',
    data: '14/06/2024',
    status: 'LAUDADO',
    indicacao: 'Tosse persistente',
    laudo: 'Sem alterações radiológicas significativas. Campos pulmonares livres. Índice cardiotorácico normal.',
  },
  {
    id: 4,
    paciente: 'Roberto Alves',
    tipo: 'Glicemia em Jejum',
    medico: 'Dra. Clara Lima',
    data: '14/06/2024',
    status: 'LAUDADO',
    indicacao: 'DM2 em acompanhamento',
    laudo: 'Glicemia: 142 mg/dL. Acima do valor de referência (70-99 mg/dL). Sugere-se ajuste terapêutico.',
  },
];

export default function SADTScreen() {
  const [pedidos, setPedidos] = useState(MOCK_PEDIDOS);
  const [tab, setTab] = useState('pendentes');
  const [selecionado, setSelecionado] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [laudo, setLaudo] = useState('');
  const [verLaudo, setVerLaudo] = useState(null);

  const filtered = pedidos.filter(p =>
    tab === 'pendentes' ? p.status === 'PENDENTE' : p.status === 'LAUDADO'
  );

  const abrirLaudo = (pedido) => {
    setSelecionado(pedido);
    setLaudo('');
    setModalVisible(true);
  };

  const salvarLaudo = () => {
    if (!laudo.trim()) {
      Alert.alert('Atenção', 'Digite o laudo técnico antes de salvar.');
      return;
    }
    setPedidos(prev => prev.map(p =>
      p.id === selecionado.id
        ? { ...p, status: 'LAUDADO', laudo }
        : p
    ));
    setModalVisible(false);
    Alert.alert('✅ Laudo inserido', 'O laudo foi salvo e enviado ao prontuário do paciente.');
  };

  const renderItem = ({ item }) => (
    <Card>
      <View>
        <View style={styles.itemHeader}>
          <View style={{ flex: 1 }}>
            <Text style={styles.tipo}>{item.tipo}</Text>
            <Text style={styles.paciente}>{item.paciente}</Text>
          </View>
          <StatusBadge status={item.status} />
        </View>
        <Text style={styles.info}>Solicitado por {item.medico} · {item.data}</Text>
        <Text style={styles.indicacao}>Indicação: {item.indicacao}</Text>

        {item.status === 'PENDENTE' ? (
          <Button
            title="Inserir Laudo"
            size="sm"
            onPress={() => abrirLaudo(item)}
            style={{ marginTop: spacing.sm }}
          />
        ) : (
          <TouchableOpacity
            style={styles.verLaudoBtn}
            onPress={() => setVerLaudo(item)}
          >
            <Text style={styles.verLaudoText}>📄 Ver laudo completo</Text>
          </TouchableOpacity>
        )}
      </View>
    </Card>
  );

  return (
    <SafeAreaView style={styles.safe}>
      {/* Tabs */}
      <View style={styles.tabs}>
        {[
          { key: 'pendentes', label: `Pendentes (${pedidos.filter(p => p.status === 'PENDENTE').length})` },
          { key: 'laudados', label: `Laudados (${pedidos.filter(p => p.status === 'LAUDADO').length})` },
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

      <FlatList
        data={filtered}
        keyExtractor={i => String(i.id)}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <EmptyState
            icon={tab === 'pendentes' ? '✅' : '🔬'}
            title={tab === 'pendentes' ? 'Sem pendências' : 'Nenhum laudo'}
            subtitle={tab === 'pendentes' ? 'Todos os exames foram laudados' : 'Nenhum laudo registrado ainda'}
          />
        }
      />

      {/* Modal Inserir Laudo */}
      <Modal visible={modalVisible} animationType="slide" presentationStyle="pageSheet">
        <SafeAreaView style={styles.safe}>
          <View style={styles.modalHeader}>
            <View>
              <Text style={styles.modalTitle}>Inserir Laudo</Text>
              <Text style={styles.modalSub}>{selecionado?.tipo} · {selecionado?.paciente}</Text>
            </View>
            <TouchableOpacity onPress={() => setModalVisible(false)}>
              <Text style={styles.cancelar}>Cancelar</Text>
            </TouchableOpacity>
          </View>

          <ScrollView contentContainerStyle={styles.modalBody}>
            <View style={styles.infoBox}>
              <Text style={styles.infoLabel}>Solicitante</Text>
              <Text style={styles.infoValue}>{selecionado?.medico}</Text>
              <Text style={styles.infoLabel} style={{ marginTop: spacing.xs }}>Indicação Clínica</Text>
              <Text style={styles.infoValue}>{selecionado?.indicacao}</Text>
            </View>

            <Input
              label="Laudo Técnico *"
              value={laudo}
              onChangeText={setLaudo}
              placeholder="Descreva os resultados do exame, achados e conclusão técnica..."
              multiline
              numberOfLines={8}
            />

            <Button
              title="💾 Salvar e Enviar ao Prontuário"
              onPress={salvarLaudo}
              size="lg"
            />
          </ScrollView>
        </SafeAreaView>
      </Modal>

      {/* Modal Ver Laudo */}
      <Modal visible={!!verLaudo} animationType="slide" presentationStyle="formSheet">
        <SafeAreaView style={[styles.safe, { padding: spacing.md }]}>
          <View style={styles.modalHeader}>
            <View>
              <Text style={styles.modalTitle}>{verLaudo?.tipo}</Text>
              <Text style={styles.modalSub}>{verLaudo?.paciente} · {verLaudo?.data}</Text>
            </View>
            <TouchableOpacity onPress={() => setVerLaudo(null)}>
              <Text style={styles.cancelar}>Fechar</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.laudoBox}>
            <Text style={styles.laudoLabel}>RESULTADO / LAUDO</Text>
            <Text style={styles.laudoContent}>{verLaudo?.laudo}</Text>
          </View>
          <Text style={styles.laudoFooter}>
            Solicitado por {verLaudo?.medico} em {verLaudo?.data}
          </Text>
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
  tab: { flex: 1, paddingVertical: 10, alignItems: 'center', borderRadius: radius.md },
  tab_active: { backgroundColor: colors.secondary },
  tabText: { ...typography.body, fontWeight: '600', color: colors.text.muted },
  tabText_active: { color: colors.text.onPrimary },

  list: { padding: spacing.md },

  itemHeader: { flexDirection: 'row', alignItems: 'flex-start', gap: spacing.sm, marginBottom: spacing.xs },
  tipo: { ...typography.body, fontWeight: '700', color: colors.text.primary },
  paciente: { ...typography.bodySmall, color: colors.text.secondary, marginTop: 2 },
  info: { ...typography.bodySmall, color: colors.text.muted },
  indicacao: { ...typography.bodySmall, color: colors.text.secondary, fontStyle: 'italic', marginTop: 2 },

  verLaudoBtn: {
    marginTop: spacing.sm,
    padding: spacing.sm,
    backgroundColor: colors.secondary + '15',
    borderRadius: radius.md,
    alignItems: 'center',
  },
  verLaudoText: { ...typography.body, color: colors.secondary, fontWeight: '600' },

  modalHeader: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start',
    padding: spacing.md, borderBottomWidth: 1, borderBottomColor: colors.border,
    backgroundColor: colors.surface,
  },
  modalTitle: { ...typography.h3, color: colors.text.primary },
  modalSub: { ...typography.bodySmall, color: colors.text.muted, marginTop: 2 },
  cancelar: { ...typography.body, color: colors.primary, fontWeight: '600' },
  modalBody: { padding: spacing.md },

  infoBox: {
    backgroundColor: colors.background,
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  infoLabel: { ...typography.label, color: colors.text.muted, textTransform: 'uppercase' },
  infoValue: { ...typography.body, color: colors.text.primary, marginTop: 2 },

  laudoBox: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.md,
    margin: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    flex: 1,
  },
  laudoLabel: {
    ...typography.label, color: colors.text.muted,
    textTransform: 'uppercase', marginBottom: spacing.sm,
  },
  laudoContent: { ...typography.body, color: colors.text.primary, lineHeight: 24 },
  laudoFooter: {
    ...typography.bodySmall, color: colors.text.muted,
    textAlign: 'center', paddingBottom: spacing.lg,
  },
});
