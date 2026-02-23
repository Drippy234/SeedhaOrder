import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function TrackingScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.replace('/')} style={styles.backBtn}>
          <Ionicons name="close" size={28} color="#FFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Track Order</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>
        
        {/* Mock Map Area */}
        <View style={styles.mapContainer}>
          <Image 
            source={{ uri: 'https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=600&auto=format&fit=crop' }} 
            style={styles.mapImage} 
          />
          <View style={styles.etaBadge}>
            <Text style={styles.etaTime}>15 - 20 min</Text>
            <Text style={styles.etaText}>Estimated Arrival</Text>
          </View>
        </View>

        {/* Order Details */}
        <View style={styles.detailsContainer}>
          <View style={styles.orderIdRow}>
            <Text style={styles.orderIdTitle}>Order #SO-849201</Text>
            <View style={styles.statusTag}>
              <Text style={styles.statusText}>On the way</Text>
            </View>
          </View>

          {/* Delivery Partner Card */}
          <View style={styles.driverCard}>
            <View style={styles.driverInfo}>
              <View style={styles.driverAvatar}>
                <Ionicons name="person" size={24} color="#0A0F1C" />
              </View>
              <View>
                <Text style={styles.driverName}>Rahul Kumar</Text>
                <Text style={styles.driverVehicle}>Delivery Partner • KL 11 AB 1234</Text>
              </View>
            </View>
            
            <View style={styles.actionButtons}>
              <TouchableOpacity style={styles.iconBtn}>
                <Ionicons name="call" size={20} color="#22C55E" />
              </TouchableOpacity>
            </View>
          </View>

          {/* Tracking Timeline */}
          <View style={styles.timelineContainer}>
            <Text style={styles.sectionTitle}>Order Status</Text>
            
            <View style={styles.timelineItem}>
              <Ionicons name="checkmark-circle" size={24} color="#22C55E" />
              <View style={styles.timelineTextContainer}>
                <Text style={styles.timelineTitleReady}>Order Confirmed</Text>
                <Text style={styles.timelineSub}>Restaurant has accepted your order.</Text>
              </View>
            </View>

            <View style={styles.timelineLineActive} />

            <View style={styles.timelineItem}>
              <Ionicons name="checkmark-circle" size={24} color="#22C55E" />
              <View style={styles.timelineTextContainer}>
                <Text style={styles.timelineTitleReady}>Food is Ready</Text>
                <Text style={styles.timelineSub}>Packed and handed over to delivery partner.</Text>
              </View>
            </View>

            <View style={styles.timelineLine} />

            <View style={styles.timelineItem}>
              <MaterialCommunityIcons name="bike" size={24} color="#D4AF37" />
              <View style={styles.timelineTextContainer}>
                <Text style={styles.timelineTitleActive}>Arriving Soon</Text>
                <Text style={styles.timelineSub}>Rahul is on the way to your location.</Text>
              </View>
            </View>
          </View>

        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0A0F1C' },
  header: { flexDirection: 'row', alignItems: 'center', padding: 20 },
  backBtn: { marginRight: 15 },
  headerTitle: { color: '#FFF', fontSize: 20, fontWeight: 'bold' },
  mapContainer: { position: 'relative', height: 250, marginHorizontal: 20, borderRadius: 15, overflow: 'hidden', borderWidth: 1, borderColor: '#2A344A' },
  mapImage: { width: '100%', height: '100%', opacity: 0.7 },
  etaBadge: { position: 'absolute', bottom: 15, left: 15, backgroundColor: '#0A0F1C', padding: 15, borderRadius: 12, borderWidth: 1, borderColor: '#D4AF37' },
  etaTime: { color: '#D4AF37', fontSize: 22, fontWeight: 'bold' },
  etaText: { color: '#A0AEC0', fontSize: 12, marginTop: 4 },
  detailsContainer: { padding: 20 },
  orderIdRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  orderIdTitle: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
  statusTag: { backgroundColor: 'rgba(34, 197, 94, 0.2)', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 6, borderWidth: 1, borderColor: '#22C55E' },
  statusText: { color: '#22C55E', fontWeight: 'bold', fontSize: 12 },
  driverCard: { backgroundColor: '#1A2235', borderRadius: 12, padding: 15, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderWidth: 1, borderColor: '#2A344A', marginBottom: 25 },
  driverInfo: { flexDirection: 'row', alignItems: 'center' },
  driverAvatar: { width: 40, height: 40, backgroundColor: '#D4AF37', borderRadius: 20, justifyContent: 'center', alignItems: 'center', marginRight: 15 },
  driverName: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },
  driverVehicle: { color: '#A0AEC0', fontSize: 12, marginTop: 2 },
  actionButtons: { flexDirection: 'row' },
  iconBtn: { width: 40, height: 40, backgroundColor: 'rgba(34, 197, 94, 0.1)', borderRadius: 20, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: '#22C55E' },
  timelineContainer: { backgroundColor: '#1A2235', borderRadius: 12, padding: 20, borderWidth: 1, borderColor: '#2A344A' },
  sectionTitle: { color: '#D4AF37', fontSize: 16, fontWeight: 'bold', marginBottom: 20 },
  timelineItem: { flexDirection: 'row', alignItems: 'flex-start' },
  timelineTextContainer: { marginLeft: 15, flex: 1 },
  timelineTitleReady: { color: '#A0AEC0', fontSize: 16, fontWeight: 'bold' },
  timelineTitleActive: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },
  timelineSub: { color: '#888', fontSize: 13, marginTop: 4, lineHeight: 18 },
  timelineLineActive: { width: 2, height: 30, backgroundColor: '#22C55E', marginLeft: 11, marginVertical: 5 },
  timelineLine: { width: 2, height: 30, backgroundColor: '#2A344A', marginLeft: 11, marginVertical: 5 },
});