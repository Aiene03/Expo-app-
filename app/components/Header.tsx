import { View, Text, StyleSheet, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Colors } from '../constants/colors';

const Header = () => {
  return (
    <View style={styles.headerContainer}>
      <View style={styles.blurContainer}>
        <View style={styles.headerContent}>
          <LinearGradient
            colors={[Colors.primary, Colors.tertiary]}
            style={styles.logoBackground}
          >
            <MaterialCommunityIcons name="chef-hat" size={28} color={Colors.white} />
          </LinearGradient>
          <View>
            <Text style={styles.headerTitle}>Smart Menu</Text>
            <Text style={styles.headerSubtitle}>AI-Powered Recipe Generator</Text>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  headerContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,
  },
  blurContainer: {
    ...Platform.select({
      ios: {
        backgroundColor: 'rgba(255, 255, 255, 0.75)',
      },
      android: {
        backgroundColor: 'rgba(255, 255, 255, 0.95)',
      },
    }),
    paddingTop: 40, // Adjust this for status bar height
    paddingBottom: 12,
    paddingHorizontal: 16,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  logoBackground: {
    width: 48,
    height: 48,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 8,
  },
  headerTitle: {
    fontSize: 20,
    color: Colors.darkGray,
    fontWeight: 'bold',
  },
  headerSubtitle: {
    fontSize: 12,
    color: Colors.gray,
  },
});

export default Header;