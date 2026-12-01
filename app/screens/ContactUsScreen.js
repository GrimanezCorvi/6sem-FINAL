import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import InfoRow from '../components/InfoRow';
import SocialIcons from '../components/SocialIcons';

export default function ContactUsScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.backButton}>
          <Ionicons name='chevron-back' size={18} color='#fff' />
        </View>
        <Text style={styles.title}>Contact Us</Text>
      </View>

      <View style={styles.imageBox}>
        <Ionicons name='headset-outline' size={90} color='#5B6CFF' />
      </View>

      <View style={styles.info}>
        <InfoRow icon='location' text='Connaught Place, Delhi, 110001' />
        <InfoRow icon='time' text='08-00 to 22-00 , All days of week' />
        <InfoRow icon='call' text='1800-420-8400' />
        <SocialIcons />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', paddingTop: 50 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingHorizontal: 16, marginBottom: 20 },
  backButton: { position: 'absolute', left: 16, width: 28, height: 28, borderRadius: 6, backgroundColor: '#9B6BFF', alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 16, fontWeight: 'bold' },
  imageBox: { alignSelf: 'center', width: 220, height: 180, borderRadius: 16, backgroundColor: '#E8ECFF', alignItems: 'center', justifyContent: 'center' },
  info: { padding: 24, marginTop: 16 },
});
