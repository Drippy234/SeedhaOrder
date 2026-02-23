import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter, Link } from 'expo-router';

const MENU_ITEMS = [
  { id: '1', name: 'Chicken Dum Biryani', price: 250, desc: 'Aromatic basmati rice cooked with tender chicken and secret spices.', type: 'Non-Veg' },
  { id: '2', name: 'Mutton Handi Biryani', price: 380, desc: 'Slow-cooked mutton with rich flavors, served in a traditional handi.', type: 'Non-Veg' },
  { id: '3', name: 'Paneer Tikka Biryani', price: 220, desc: 'Smoky paneer cubes layered with fragrant rice.', type: 'Veg' },
];

export default function MenuScreen() {
  const router = useRouter();
  
  // Cart Memory
  const [cartCount, setCartCount] = useState(0);
  const [cartTotal, setCartTotal] = useState(0);

  // Math logic for the Add button
  const handleAddItem = (price: number) => {
    setCartCount(prev => prev + 1);
    setCartTotal(prev => prev + price);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color="#FFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Royal Spice Kitchen</Text>
      </View>

      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <Text style={styles.sectionTitle}>Recommended</Text>

        {MENU_ITEMS.map((item) => (
          <View key={item.id} style={styles.menuItem}>
            <View style={styles.itemInfo}>
              <View style={styles.typeTag}>
                <View style={[styles.dot, { backgroundColor: item.type === 'Veg' ? '#22C55E' : '#EF4444' }]} />
              </View>
              <Text style={styles.itemName}>{item.name}</Text>
              <Text style={styles.itemPrice}>₹{item.price}</Text>
              <Text style={styles.itemDesc}>{item.desc}</Text>
            </View>
            
            <View style={styles.actionContainer}>
              <TouchableOpacity style={styles.addBtn} onPress={() => handleAddItem(item.price)}>
                <Text style={styles.addBtnText}>ADD</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </ScrollView>

      {/* FLOATING CART BAR (Only shows up if you add an item) */}
      {cartCount > 0 && (
        <View style={styles.floatingCart}>
          <View>
            <Text style={styles.cartItems}>{cartCount} ITEM{cartCount > 1 ? 'S' : ''}</Text>
            <Text style={styles.cartTotal}>₹{cartTotal}</Text>
          </View>
          <Link href={{ pathname: '/cart', params: { total: cartTotal } }} asChild>
            <TouchableOpacity style={styles.checkoutBtn}>
              <Text style={styles.checkoutText}>Checkout</Text>
              <Ionicons name="chevron-forward" size={20} color="#0A0F1C" />
            </TouchableOpacity>
          </Link>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0A0F1C' },
  header: { flexDirection: 'row', alignItems: 'center', padding: 20, borderBottomWidth: 1, borderBottomColor: '#1A2235' },
  backBtn: { marginRight: 15 },
  headerTitle: { color: '#FFF', fontSize: 20, fontWeight: 'bold' },
  sectionTitle: { color: '#D4AF37', fontSize: 18, fontWeight: 'bold', marginBottom: 15 },
  menuItem: { backgroundColor: '#1A2235', borderRadius: 12, padding: 15, marginBottom: 15, flexDirection: 'row', justifyContent: 'space-between', borderWidth: 1, borderColor: '#2A344A' },
  itemInfo: { flex: 1, paddingRight: 15 },
  typeTag: { width: 14, height: 14, borderWidth: 1, borderColor: '#A0AEC0', justifyContent: 'center', alignItems: 'center', marginBottom: 5 },
  dot: { width: 6, height: 6, borderRadius: 3 },
  itemName: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },
  itemPrice: { color: '#FFF', fontSize: 15, marginTop: 4 },
  itemDesc: { color: '#A0AEC0', fontSize: 12, marginTop: 6, lineHeight: 18 },
  actionContainer: { justifyContent: 'center', alignItems: 'center' },
  addBtn: { backgroundColor: '#D4AF37', paddingHorizontal: 20, paddingVertical: 8, borderRadius: 8 },
  addBtnText: { color: '#0A0F1C', fontWeight: 'bold' },
  
  // New Cart Styles
  floatingCart: { position: 'absolute', bottom: 30, left: 20, right: 20, backgroundColor: '#22C55E', borderRadius: 12, padding: 15, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', elevation: 5 },
  cartItems: { color: '#0A0F1C', fontWeight: 'bold', fontSize: 12 },
  cartTotal: { color: '#0A0F1C', fontWeight: 'bold', fontSize: 18 },
  checkoutBtn: { flexDirection: 'row', alignItems: 'center' },
  checkoutText: { color: '#0A0F1C', fontWeight: 'bold', fontSize: 16, marginRight: 5 },
});