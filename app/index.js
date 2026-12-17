import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  ActivityIndicator,
  Pressable,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import UrunKarti from '../components/UrunKarti';
import { useSepet } from '../context/SepetContext';

export default function AnaSayfa() {
  const router = useRouter();
  const { toplamAdet } = useSepet();

  const [urunler, setUrunler] = useState([]);
  const [arama, setArama] = useState('');
  const [yukleniyor, setYukleniyor] = useState(true);
  const [hata, setHata] = useState('');

  async function urunleriGetir(aranan = '') {
    try {
      setYukleniyor(true);
      setHata('');

      const temiz = aranan.trim();
      const url = temiz
        ? `https://dummyjson.com/products/search?q=${encodeURIComponent(temiz)}`
        : 'https://dummyjson.com/products?limit=20';

      const cevap = await fetch(url);
      if (!cevap.ok) {
        throw new Error('Ürünler alınamadı.');
      }

      const veri = await cevap.json();
      setUrunler(veri.products || []);
    } catch (error) {
      setHata(error.message || 'Bir hata oluştu.');
    } finally {
      setYukleniyor(false);
    }
  }

  useEffect(() => {
    const zamanlayici = setTimeout(() => {
      urunleriGetir(arama);
    }, 300);

    return () => clearTimeout(zamanlayici);
  }, [arama]);

  return (
    <SafeAreaView style={styles.container} edges={['bottom', 'left', 'right']}>
      <View style={styles.ustAlan}>
        <Text style={styles.baslik}>E-Ticaret Mağazam</Text>
        <Pressable
          style={({ pressed }) => [
            styles.sepetButon,
            { opacity: pressed ? 0.75 : 1 },
          ]}
          onPress={() => router.push('/sepet')}
        >
          <Text style={styles.butonYazi}>Sepetim ({toplamAdet})</Text>
        </Pressable>
      </View>

      <View style={styles.aramaAlani}>
        <TextInput
          style={styles.aramaInput}
          value={arama}
          onChangeText={setArama}
          placeholder="Ürün ara (ör. phone)..."
          placeholderTextColor="#9D174D"
        />
      </View>

      {yukleniyor ? (
        <ActivityIndicator size="large" color="#DB2777" style={styles.yukleme} />
      ) : hata ? (
        <View style={styles.mesajAlani}>
          <Text style={styles.hata}>{hata}</Text>
          <Pressable
            style={styles.tekrarButon}
            onPress={() => urunleriGetir(arama)}
          >
            <Text style={styles.butonYazi}>Tekrar Dene</Text>
          </Pressable>
        </View>
      ) : (
        <FlatList
          data={urunler}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={styles.liste}
          ListEmptyComponent={
            <Text style={styles.bosYazi}>Gösterilecek ürün bulunamadı.</Text>
          }
          renderItem={({ item }) => (
            <UrunKarti
              urun={item}
              onPress={() => router.push(`/urun/${item.id}`)}
            />
          )}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF1F2',
  },
  ustAlan: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 10,
  },
  baslik: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#831843',
    flex: 1,
  },
  sepetButon: {
    backgroundColor: '#DB2777',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 10,
  },
  butonYazi: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  aramaAlani: {
    paddingHorizontal: 16,
    paddingBottom: 12,
  },
  aramaInput: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#FBCFE8',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 15,
    color: '#831843',
  },
  liste: {
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
  yukleme: {
    flex: 1,
    justifyContent: 'center',
  },
  mesajAlani: {
    alignItems: 'center',
    marginTop: 40,
    padding: 16,
  },
  hata: {
    color: '#DC2626',
    marginBottom: 16,
    textAlign: 'center',
  },
  bosYazi: {
    textAlign: 'center',
    marginTop: 40,
    color: '#9D174D',
    fontSize: 15,
  },
  tekrarButon: {
    backgroundColor: '#DB2777',
    padding: 12,
    borderRadius: 10,
  },
});