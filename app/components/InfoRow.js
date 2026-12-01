import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function InfoRow({ icon, text, color = '#F28C28' }) {
  return (
    <View style={styles.row}>
      <Ionicons name={icon} size={20} color={color} />
      <Text style={styles.text}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 10,
  },
  text: {
    marginLeft: 12,
    fontSize: 14,
    color: '#222',
  },
});
