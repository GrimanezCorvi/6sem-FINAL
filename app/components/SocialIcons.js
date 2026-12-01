import { View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const redes = [
  { name: 'logo-twitter', color: '#1DA1F2' },
  { name: 'logo-facebook', color: '#3B5998' },
  { name: 'logo-instagram', color: '#E1306C' },
];

export default function SocialIcons() {
  return (
    <View style={styles.container}>
      {redes.map((red) => (
        <View key={red.name} style={[styles.circle, { backgroundColor: red.color }]}>
          <Ionicons name={red.name} size={18} color={'#fff'} />
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 24,
  },
  circle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 10,
  },
});
