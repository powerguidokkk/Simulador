import React, { useMemo, useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { Picker } from '@react-native-picker/picker';

const INTEREST = 0.0403; // 4,03% a.m.

const brl = (v) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

// Entrada: guardamos somente dígitos (centavos) em entryDigits
function maskCurrencyFromDigits(digits) {
  const cents = parseInt(digits || '0', 10);
  const value = cents / 100;
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function digitsFromMasked(masked) {
  return (masked || '').replace(/\D/g, '');
}

export default function SimulatorScreen({ route, navigation }) {
  const { car } = route.params;
  const [entryDigits, setEntryDigits] = useState(''); // em centavos como string
  const [installments, setInstallments] = useState(5);

  const entryValue = useMemo(() => (parseInt(entryDigits || '0', 10) / 100), [entryDigits]);
  const minEntry = useMemo(() => car.price * 0.30, [car.price]);

  function handleCalculate() {
    if (entryValue < minEntry) {
      Alert.alert('Entrada insuficiente', `A entrada mínima é de ${brl(minEntry)} (30% do veículo).`);
      return;
    }
    const pv = car.price - entryValue; // valor financiado
    const n = installments;
    const i = INTEREST;
    const pmt = (pv * i) / (1 - Math.pow(1 + i, -n));
    const totalFinanced = pmt * n;
    const juros = totalFinanced - pv;
    const totalPago = entryValue + totalFinanced;

    navigation.navigate('Result', {
      car,
      entryValue,
      installments: n,
      interestMonthly: INTEREST,
      pmt,
      totalFinanced,
      juros,
      totalPago,
    });
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Simulador de Financiamento</Text>

      <View style={styles.row}>
        <Text style={styles.label}>Automóvel</Text>
        <Text style={styles.value}>{car.name}</Text>
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>Preço</Text>
        <Text style={styles.value}>{brl(car.price)}</Text>
      </View>

      <View style={{ height: 12 }} />

      <Text style={styles.label}>Valor de Entrada (mín. 30%  de R$ {car.price} )</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={maskCurrencyFromDigits(entryDigits)}
        onChangeText={(text) => setEntryDigits(digitsFromMasked(text))}
        placeholder="R$ 0,00"
      />
      <Text style={styles.helper}>Entrada mínima: {brl(minEntry)}</Text>

      <View style={{ height: 12 }} />

      <Text style={styles.label}>Taxa de Juros (a.m.)</Text>
      <Text style={styles.readonlyBox}>4,03% ao mês (fixa)</Text>

      <View style={{ height: 12 }} />

      <Text style={styles.label}>Número de parcelas</Text>
      <View style={styles.pickerBox}>
        <Picker
          selectedValue={installments}
          onValueChange={(v) => setInstallments(v)}
        >
          {[10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,26,28,30,35,40,45,50,60].map((n) => (
            <Picker.Item key={n} label={`${n} parcelas`} value={n} />
          ))}
        </Picker>
      </View>

      <View style={{ height: 16 }} />

      <TouchableOpacity style={styles.button} onPress={handleCalculate}>
        <Text style={styles.buttonText}>Calcular</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#ffffff' },
  title: { fontSize: 22, fontWeight: '800', color: '#111827', marginBottom: 12 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 },
  label: { fontSize: 14, color: '#374151' },
  value: { fontSize: 16, fontWeight: '700', color: '#111827' },
  input: { borderWidth: 1, borderColor: '#e5e7eb', borderRadius: 12, padding: 12, fontSize: 16 },
  helper: { marginTop: 6, fontSize: 12, color: '#6b7280' },
  readonlyBox: { borderWidth: 1, borderColor: '#e5e7eb', borderRadius: 12, padding: 12, fontSize: 16, color: '#111827', backgroundColor: '#f9fafb' },
  pickerBox: { borderWidth: 1, borderColor: '#e5e7eb', borderRadius: 12, overflow: 'hidden' },
  button: { backgroundColor: '#2563eb', paddingVertical: 14, borderRadius: 14, alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: '800', fontSize: 16 },
});