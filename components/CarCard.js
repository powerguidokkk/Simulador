import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';

const brl = (v) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

export default function CarCard({ car, onPress }) {
  return (
    <View style={styles.wrapper}>
      <Image
        source={{ uri: car.image }}
        style={styles.image}
        resizeMode="contain"
      />
      <Text style={styles.name}>{car.name}</Text>
      <Text style={styles.price}>{brl(car.price)}</Text>
      <TouchableOpacity style={styles.button} onPress={onPress}>
        <Text style={styles.buttonText}>Simular</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: '48%',             // importante para 2 colunas
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 16,
    padding: 12,
    alignItems: 'center',
  },
  image: {
    width: '100%',
    height: 90,
    marginBottom: 8,
  },
  name: {
    fontSize: 15,
    fontWeight: '700',
    color: '#111827',
    textAlign: 'center',
  },
  price: {
    fontSize: 13,
    color: '#4b5563',
    marginBottom: 8,
  },
  button: {
    backgroundColor: '#2563eb',
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 12,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '700',
  },
});