import { View, Text, SafeAreaView, Pressable } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import IngredientSelector from '../components/IngredientSelector';
import MenuDisplay from '../components/MenuDisplay';
import { Colors } from '../constants/colors';
import styles from './styles';
import Header from '../components/Header';
import { useMenu } from '../hooks/useMenu';

export default function Index() {
  const {
    selectedIngredients,
    showMenu,
    handleGenerateMenu,
    handleBackToSelection,
  } = useMenu();

  return (
    <LinearGradient
      colors={[Colors.primary, Colors.orange400, Colors.secondary]}
      style={styles.container}
    >
      <SafeAreaView style={styles.safeArea}>
        <Header />

        {/* Main Content */}
        <View style={[styles.main, { paddingTop: 80 }]}>
          {!showMenu ? (
            <IngredientSelector onGenerateMenu={handleGenerateMenu} />
          ) : (
            <View style={{ flex: 1 }}>
              <Pressable
                onPress={handleBackToSelection}
                style={styles.backButton}
              >
                <MaterialCommunityIcons
                  name="arrow-left"
                  size={20}
                  color={Colors.white}
                />
                <Text style={styles.backButtonText}>Back</Text>
              </Pressable>
              <MenuDisplay selectedIngredients={selectedIngredients} />
            </View>
          )}
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
}