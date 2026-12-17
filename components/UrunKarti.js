import React from 'react';
import { View, Text, Image, Pressable, StyleSheet } from 'react-native';

export default function UrunKarti({ urun, onPress }) {
  return (
    <Pressable
      style={({ pressed }) => [styles.kart, { opacity: pressed ? 0.75 : 1 }]}
      onPress={onPress}
    >
      <Image
        source={{ uri: urun.thumbnail }}
        style={styles.resim}
        resizeMode="contain"
      />

      <View style={styles.bilgiler}>
        <Text style={styles.baslik} numberOfLines={2}>
          {urun.title}
        </Text>
        <Text style={styles.puan}>Puan: {urun.rating}</Text>
        <Text style={styles.fiyat}>${urun.price.toFixed(2)}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  kart: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#FBCFE8',
    alignItems: 'center',
  },
  resim: {
    width: 90,
    height: 90,
    marginRight: 12,
    borderRadius: 10,
    backgroundColor: '#FCE7F3',
  },
  bilgiler: {
    flex: 1,
    gap: 5,
  },
  baslik: {
    fontSize: 16,
    fontWeight: '600',
    color: '#831843',
  },
  puan: {
    fontSize: 13,
    fontWeight: '600',
    color: '#9D174D',
  },
  fiyat: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#DB2777',
  },
});