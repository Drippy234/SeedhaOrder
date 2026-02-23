import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, ScrollView, Image, TouchableOpacity, StatusBar } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';
import { Link } from 'expo-router';

// --- MOCK DATA ---
const CATEGORIES = [
  { id: '0', name: 'All', icon: 'food' },
  { id: '1', name: 'Biryani', icon: 'rice' },
  { id: '2', name: 'Pizza', icon: 'pizza' },
  { id: '3', name: 'Thali', icon: 'silverware-variant' },
  { id: '4', name: 'Burgers', icon: 'hamburger' },
];

const FEED = [
  { id: '1', name: 'Royal Spice Kitchen', category: 'Biryani', rating: '4.9', time: '20:35 min', image: 'https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?q=80&w=500&auto=format&fit=crop' },
  { id: '2', name: 'Oven Story Pizza', category: 'Pizza', rating: '4.7', time: '30:45 min', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=500&auto=format&fit=crop' }
];

export default function App() {
  // App Memory (State)
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  // Filter the feed based on search and category
  const filteredFeed = FEED.filter((item) => {
    const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="light-content" backgroundColor="#0A0F1C" />
        
        {/* HEADER */}
        <View style={styles.header}>
          <View style={styles.logoContainer}>
            <Text style={styles.logoText}>Seedha Order</Text>
            <MaterialCommunityIcons name="leaf" size={20} color="#D4AF37" />
          </View>
          
          {/* TEMPORARY LOGIN LINK */}
          <Link href="/login" asChild>
            <TouchableOpacity>
              <Ionicons name="person-circle-outline" size={32} color="#D4AF37" />
            </TouchableOpacity>
          </Link>
        </View>

        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
          
          {/* INTERACTIVE SEARCH BAR */}
          <View style={styles.searchContainer}>
            <Ionicons name="search" size={20} color="#888" style={styles.searchIcon} />
            <TextInput 
              style={styles.searchInput} 
              placeholder="Search for direct deals..." 
              placeholderTextColor="#888"
              value={searchQuery}
              onChangeText={setSearchQuery} // Updates as you type
            />
          </View>

          {/* INTERACTIVE CATEGORIES */}
          <View style={styles.sectionContainer}>
            <Text style={styles.sectionTitle}>Category</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryScroll}>
              {CATEGORIES.map((cat) => (
                <TouchableOpacity 
                  key={cat.id} 
                  style={styles.categoryItem}
                  onPress={() => setActiveCategory(cat.name)} // Updates on click
                >
                  <View style={[styles.categoryCircle, activeCategory === cat.name && styles.activeCategoryCircle]}>
                    <MaterialCommunityIcons name={cat.icon as any} size={28} color={activeCategory === cat.name ? '#D4AF37' : '#A0AEC0'} />
                  </View>
                  <Text style={[styles.categoryText, activeCategory === cat.name && styles.activeCategoryText]}>{cat.name}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>

          {/* FEED LIST */}
          <View style={styles.sectionContainer}>
            <Text style={styles.sectionTitle}>Feed</Text>
            {filteredFeed.length === 0 ? (
              <Text style={{color: '#888', textAlign: 'center', marginTop: 20}}>No items found.</Text>
            ) : (
              filteredFeed.map((item) => (
                <Link href="/menu" asChild key={item.id}>
                  <TouchableOpacity style={styles.card}>
                    <View style={styles.imageContainer}>
                      <Image source={{ uri: item.image }} style={styles.cardImage} />
                      <View style={styles.ratingBadge}>
                        <Ionicons name="star" size={12} color="#0A0F1C" />
                        <Text style={styles.ratingText}>{item.rating}</Text>
                      </View>
                    </View>
                    <View style={styles.cardDetails}>
                      <Text style={styles.cardTitle}>{item.name}</Text>
                      <Text style={styles.cardSubtitle}>{item.category}</Text>
                      <View style={styles.cardFooter}>
                        <View style={styles.commissionTag}>
                          <Text style={styles.commissionText}>0% Commission | Gold Partner</Text>
                        </View>
                        <Text style={styles.timeText}>{item.time}</Text>
                      </View>
                    </View>
                  </TouchableOpacity>
                </Link>
              ))
            )}
          </View>
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0A0F1C' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingTop: 20, paddingBottom: 10 },
  logoContainer: { flexDirection: 'row', alignItems: 'center' },
  logoText: { fontSize: 24, fontWeight: 'bold', color: '#FFF', marginRight: 5 },
  searchContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#1A2235', marginHorizontal: 20, marginTop: 15, borderRadius: 15, paddingHorizontal: 15, height: 50 },
  searchIcon: { marginRight: 10 },
  searchInput: { flex: 1, color: '#FFF', fontSize: 16 },
  sectionContainer: { marginTop: 25, paddingHorizontal: 20 },
  sectionTitle: { fontSize: 18, fontWeight: '600', color: '#FFF', marginBottom: 15 },
  categoryScroll: { flexDirection: 'row' },
  categoryItem: { alignItems: 'center', marginRight: 20 },
  categoryCircle: { width: 65, height: 65, borderRadius: 32.5, backgroundColor: '#1A2235', justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: '#2A344A', marginBottom: 8 },
  activeCategoryCircle: { borderColor: '#D4AF37', backgroundColor: '#221A0F' },
  categoryText: { color: '#A0AEC0', fontSize: 12 },
  activeCategoryText: { color: '#D4AF37', fontWeight: 'bold' },
  card: { backgroundColor: '#1A2235', borderRadius: 15, marginBottom: 20, overflow: 'hidden', borderWidth: 1, borderColor: '#2A344A' },
  imageContainer: { position: 'relative' },
  cardImage: { width: '100%', height: 180 },
  ratingBadge: { position: 'absolute', top: 15, right: 15, backgroundColor: '#D4AF37', flexDirection: 'row', alignItems: 'center', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8 },
  ratingText: { color: '#0A0F1C', fontWeight: 'bold', fontSize: 12, marginLeft: 4 },
  cardDetails: { padding: 15 },
  cardTitle: { color: '#FFF', fontSize: 18, fontWeight: 'bold', marginBottom: 4 },
  cardSubtitle: { color: '#A0AEC0', fontSize: 14, marginBottom: 15 },
  cardFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  commissionTag: { backgroundColor: '#D4AF37', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 6 },
  commissionText: { color: '#0A0F1C', fontWeight: 'bold', fontSize: 12 },
  timeText: { color: '#A0AEC0', fontSize: 14 },
});