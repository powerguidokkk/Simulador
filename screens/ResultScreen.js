import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

const brl = (v) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

export default function ResultScreen({ route, navigation }) {
  const {
    car,
    entryValue,
    installments,
    interestMonthly,
    pmt,
    totalFinanced,
    juros,
    totalPago,
  } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Resultado</Text>

      <Text style={styles.item}><Text style={styles.label}>Automóvel: </Text>{car.name}</Text>
      <Text style={styles.item}><Text style={styles.label}>Entrada: </Text>{brl(entryValue)}</Text>
      <Text style={styles.item}><Text style={styles.label}>Parcelas: </Text>{installments}x</Text>
      <Text style={styles.item}><Text style={styles.label}>Juros (a.m.): </Text>{(interestMonthly*100).toFixed(2)}%</Text>

      <View style={styles.box}>
        <Text style={styles.boxItem}><Text style={styles.boxLabel}>Parcela (PMT): </Text>{brl(pmt)}</Text>
        <Text style={styles.boxItem}><Text style={styles.boxLabel}>Total financiado: </Text>{brl(totalFinanced)}</Text>
        <Text style={styles.boxItem}><Text style={styles.boxLabel}>Total de juros: </Text>{brl(juros)}</Text>
        <Text style={styles.boxItem}><Text style={styles.boxLabel}>Total pago (com entrada): </Text>{brl(totalPago)}</Text>
      </View>

      <TouchableOpacity style={styles.button} onPress={() => navigation.popToTop()}>
        <Text style={styles.buttonText}>Nova Simulação</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#ffffff' },
  title: { fontSize: 22, fontWeight: '800', color: '#111827', marginBottom: 12 },
  item: { fontSize: 14, color: '#374151', marginBottom: 4 },
  label: { fontWeight: '700', color: '#111827' },
  box: { marginTop: 12, borderWidth: 1, borderColor: '#e5e7eb', borderRadius: 16, padding: 14, backgroundColor: '#f9fafb' },
  boxItem: { fontSize: 16, color: '#111827', marginBottom: 6 },
  boxLabel: { fontWeight: '700' },
  button: { marginTop: 16, backgroundColor: '#2563eb', paddingVertical: 14, borderRadius: 14, alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: '800', fontSize: 16 },
});