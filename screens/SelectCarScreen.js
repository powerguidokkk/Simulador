import React from 'react';
import { View, FlatList, StyleSheet } from 'react-native';
import CarCard from '../components/CarCard';
import cars from '../constants/cars';

export default function SelectCarScreen({ navigation }) {

  console.log(cars)
  return (
    <View style={styles.container}>
      <FlatList
        data={cars}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <CarCard
            car={item}
            onPress={() => navigation.navigate('Simulator', { car: item })}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  row: {
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  listContent: {
    padding: 16,
  },
});