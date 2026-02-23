import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter, useLocalSearchParams } from 'expo-router';

export default function CartScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  
  // Grab the total passed from the menu, or default to 0
  const itemTotal = Number(params.total) || 0; 
  const deliveryFee = 20;
  const grandTotal = itemTotal + deliveryFee;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color="#FFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Order Summary</Text>
      </View>

      <View style={styles.billCard}>
        <Text style={styles.billTitle}>Bill Details</Text>
        
        <View style={styles.row}>
          <Text style={styles.rowText}>Item Total</Text>
          <Text style={styles.rowText}>₹{itemTotal}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.rowText}>Delivery Partner Fee</Text>
          <Text style={styles.rowText}>₹{deliveryFee}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.rowText}>Seedha Order Commission</Text>
          <Text style={styles.discountText}>₹0</Text>
        </View>
        
        <View style={styles.divider} />
        
        <View style={styles.row}>
          <Text style={styles.totalText}>To Pay</Text>
          <Text style={styles.totalText}>₹{grandTotal}</Text>
        </View>
      </View>

      {/* Replaced <Link> with reliable onPress routing */}
      <TouchableOpacity 
        style={styles.payBtn} 
        onPress={() => router.push('/tracking')}
      >
        <Text style={styles.payBtnText}>Proceed to Pay ₹{grandTotal}</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0A0F1C', padding: 20 },
  header: { flexDirection: 'row', alignItems: 'center', marginBottom: 30, paddingTop: 10 },
  backBtn: { marginRight: 15 },
  headerTitle: { color: '#FFF', fontSize: 20, fontWeight: 'bold' },
  billCard: { backgroundColor: '#1A2235', borderRadius: 12, padding: 20, borderWidth: 1, borderColor: '#2A344A' },
  billTitle: { color: '#D4AF37', fontSize: 18, fontWeight: 'bold', marginBottom: 15 },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  rowText: { color: '#A0AEC0', fontSize: 14 },
  discountText: { color: '#22C55E', fontSize: 14, fontWeight: 'bold' },
  divider: { height: 1, backgroundColor: '#2A344A', marginVertical: 15 },
  totalText: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
  payBtn: { backgroundColor: '#D4AF37', padding: 18, borderRadius: 12, alignItems: 'center', position: 'absolute', bottom: 30, left: 20, right: 20 },
  payBtnText: { color: '#0A0F1C', fontSize: 16, fontWeight: 'bold' },
});