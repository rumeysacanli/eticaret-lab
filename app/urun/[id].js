import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  Pressable,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { useSepet } from '../../context/SepetContext';

export default function UrunDetay() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { sepeteEkle } = useSepet();

  const [urun, setUrun] = useState(null);
  const [yukleniyor, setYukleniyor] = useState(true);
  const [hata, setHata] = useState('');

  useEffect(() => {
    let aktif = true;

    async function urunGetir() {
      try {
        setYukleniyor(true);
        setHata('');
        setUrun(null);

        const cevap = await fetch(`https://dummyjson.com/products/${id}`);
        if (!cevap.ok) {
          throw new Error('Ürün bulunamadı.');
        }

        const veri = await cevap.json();
        if (aktif) {
          setUrun(veri);
        }
      } catch (error) {
        if (aktif) {
          setHata(error.message || 'Bir hata oluştu.');
        }
      } finally {
        if (aktif) {
          setYukleniyor(false);
        }
      }
    }

    if (id) {
      urunGetir();
    }

    return () => {
      aktif = false;
    };
  }, [id]);

  const indirimOrani = urun?.discountPercentage || 0;
  const indirimliFiyat = urun
    ? urun.price * (1 - indirimOrani / 100)
    : 0;

  return (
    <>
      <Stack.Screen
        options={{
          title: urun ? urun.title : 'Ürün Detayı',
        }}
      />

      <SafeAreaView style={styles.container} edges={['bottom', 'left', 'right']}>
        {yukleniyor ? (
          <ActivityIndicator size="large" color="#DB2777" style={styles.yukleme} />
        ) : hata ? (
          <View style={styles.mesajAlani}>
            <Text style={styles.hata}>{hata}</Text>
          </View>
        ) : urun ? (
          <ScrollView contentContainerStyle={styles.icerik}>
            <Image
              source={{ uri: urun.thumbnail }}
              style={styles.resim}
              resizeMode="contain"
            />

            <Text style={styles.baslik}>{urun.title}</Text>

            <View style={styles.fiyatKutu}>
              <Text style={styles.fiyat}>${urun.price.toFixed(2)}</Text>
              {indirimOrani > 0 && (
                <>
                  <Text style={styles.indirimOrani}>
                    İndirim oranı: %{indirimOrani.toFixed(1)}
                  </Text>
                  <Text style={styles.indirimliFiyat}>
                    İndirimli fiyat: ${indirimliFiyat.toFixed(2)}
                  </Text>
                </>
              )}
            </View>

            <Text style={styles.meta}>Kategori: {urun.category}</Text>
            <Text style={styles.meta}>Puan: {urun.rating}</Text>

            <Text style={styles.aciklamaBaslik}>Ürün Açıklaması</Text>
            <Text style={styles.aciklama}>{urun.description}</Text>

            <Pressable
              style={({ pressed }) => [
                styles.buton,
                { opacity: pressed ? 0.75 : 1 },
              ]}
              onPress={() => {
                sepeteEkle(urun);
                router.push('/sepet');
              }}
            >
              <Text style={styles.butonYazi}>Sepete Ekle</Text>
            </Pressable>
          </ScrollView>
        ) : (
          <View style={styles.mesajAlani}>
            <Text style={styles.hata}>Ürün bilgisi bulunamadı.</Text>
          </View>
        )}
      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF1F2',
  },
  yukleme: {
    flex: 1,
    justifyContent: 'center',
  },
  mesajAlani: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  icerik: {
    padding: 20,
    paddingBottom: 35,
  },
  resim: {
    width: '100%',
    height: 240,
    marginBottom: 20,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#FBCFE8',
  },
  baslik: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#831843',
    marginBottom: 12,
  },
  fiyatKutu: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: '#FBCFE8',
    marginBottom: 14,
    gap: 4,
  },
  fiyat: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#DB2777',
  },
  indirimOrani: {
    fontSize: 14,
    color: '#9D174D',
    fontWeight: '600',
  },
  indirimliFiyat: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#16A34A',
  },
  meta: {
    fontSize: 15,
    color: '#9D174D',
    marginBottom: 6,
    fontWeight: '500',
  },
  aciklamaBaslik: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#831843',
    marginTop: 12,
    marginBottom: 8,
  },
  aciklama: {
    fontSize: 15,
    lineHeight: 24,
    color: '#4C0519',
    marginBottom: 25,
  },
  buton: {
    backgroundColor: '#DB2777',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  butonYazi: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  hata: {
    fontSize: 16,
    color: '#DC2626',
    textAlign: 'center',
  },
});