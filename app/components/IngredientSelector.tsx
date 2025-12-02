import { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  SectionList,
  TouchableOpacity,
} from 'react-native';
import { MaterialIcons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors } from '../constants/colors';

const INGREDIENTS = [
  // Proteins
  { id: 'chicken', name: 'Chicken', category: 'Protein', emoji: '🍗' },
  { id: 'beef', name: 'Beef', category: 'Protein', emoji: '🥩' },
  { id: 'pork', name: 'Pork', category: 'Protein', emoji: '🥓' },
  { id: 'fish', name: 'Fish', category: 'Protein', emoji: '🐟' },
  { id: 'shrimp', name: 'Shrimp', category: 'Protein', emoji: '🦐' },
  { id: 'tofu', name: 'Tofu', category: 'Protein', emoji: '🧈' },
  { id: 'eggs', name: 'Eggs', category: 'Protein', emoji: '🥚' },

  // Vegetables
  { id: 'tomatoes', name: 'Tomatoes', category: 'Vegetables', emoji: '🍅' },
  { id: 'onions', name: 'Onions', category: 'Vegetables', emoji: '🧅' },
  { id: 'garlic', name: 'Garlic', category: 'Vegetables', emoji: '🧄' },
  { id: 'carrots', name: 'Carrots', category: 'Vegetables', emoji: '🥕' },
  { id: 'broccoli', name: 'Broccoli', category: 'Vegetables', emoji: '🥦' },
  { id: 'spinach', name: 'Spinach', category: 'Vegetables', emoji: '🥬' },
  { id: 'mushrooms', name: 'Mushrooms', category: 'Vegetables', emoji: '🍄' },
  {
    id: 'bell-peppers',
    name: 'Bell Peppers',
    category: 'Vegetables',
    emoji: '🫑',
  },
  { id: 'potatoes', name: 'Potatoes', category: 'Vegetables', emoji: '🥔' },
  { id: 'lettuce', name: 'Lettuce', category: 'Vegetables', emoji: '🥗' },
  { id: 'cucumber', name: 'Cucumber', category: 'Vegetables', emoji: '🥒' },

  // Grains & Pasta
  { id: 'rice', name: 'Rice', category: 'Grains & Pasta', emoji: '🍚' },
  { id: 'pasta', name: 'Pasta', category: 'Grains & Pasta', emoji: '🍝' },
  { id: 'bread', name: 'Bread', category: 'Grains & Pasta', emoji: '🍞' },
  { id: 'flour', name: 'Flour', category: 'Grains & Pasta', emoji: '🌾' },

  // Dairy
  { id: 'milk', name: 'Milk', category: 'Dairy', emoji: '🥛' },
  { id: 'cheese', name: 'Cheese', category: 'Dairy', emoji: '🧀' },
  { id: 'butter', name: 'Butter', category: 'Dairy', emoji: '🧈' },
  { id: 'cream', name: 'Cream', category: 'Dairy', emoji: '🥛' },
  { id: 'yogurt', name: 'Yogurt', category: 'Dairy', emoji: '🥛' },

  // Fruits
  { id: 'apples', name: 'Apples', category: 'Fruits', emoji: '🍎' },
  { id: 'bananas', name: 'Bananas', category: 'Fruits', emoji: '🍌' },
  { id: 'berries', name: 'Berries', category: 'Fruits', emoji: '🫐' },
  { id: 'lemon', name: 'Lemon', category: 'Fruits', emoji: '🍋' },
  { id: 'oranges', name: 'Oranges', category: 'Fruits', emoji: '🍊' },

  // Pantry Staples
  { id: 'olive-oil', name: 'Olive Oil', category: 'Pantry', emoji: '🫒' },
  { id: 'soy-sauce', name: 'Soy Sauce', category: 'Pantry', emoji: '🥫' },
  { id: 'honey', name: 'Honey', category: 'Pantry', emoji: '🍯' },
  { id: 'sugar', name: 'Sugar', category: 'Pantry', emoji: '🧂' },
  { id: 'chocolate', name: 'Chocolate', category: 'Pantry', emoji: '🍫' },
  { id: 'vanilla', name: 'Vanilla', category: 'Pantry', emoji: '🌿' },
];

interface IngredientSelectorProps {
  onGenerateMenu: (ingredients: string[]) => void;
}

export default function IngredientSelector({
  onGenerateMenu,
}: IngredientSelectorProps) {
  const [selectedIngredients, setSelectedIngredients] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  const handleToggleIngredient = (ingredientId: string) => {
    setSelectedIngredients((prev) =>
      prev.includes(ingredientId)
        ? prev.filter((id) => id !== ingredientId)
        : [...prev, ingredientId]
    );
  };

  const handleGenerateMenu = () => {
    if (selectedIngredients.length > 0) {
      onGenerateMenu(selectedIngredients);
    }
  };

  const filteredIngredients = INGREDIENTS.filter((ingredient) =>
    ingredient.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const sections = Array.from(
    new Set(filteredIngredients.map((i) => i.category))
  )
    .map((category) => ({
      title: category,
      data: filteredIngredients.filter((i) => i.category === category),
    }))
    .filter((section) => section.data.length > 0);

  const renderIngredientCard = ({ item }: { item: any }) => {
    const isSelected = selectedIngredients.includes(item.id);
    return (
      <TouchableOpacity
        onPress={() => handleToggleIngredient(item.id)}
        style={styles.ingredientCard}
        activeOpacity={0.7}
      >
        <LinearGradient
          colors={
            isSelected
              ? ['#F97316', '#EA580C']
              : ['#F9FAFB', '#F9FAFB']
          }
          style={[
            styles.ingredientCardGradient,
            isSelected && styles.ingredientCardSelected,
          ]}
        >
          <View style={styles.ingredientCardContent}>
            <View
              style={[
                styles.ingredientEmojiContainer,
                isSelected
                  ? { backgroundColor: 'rgba(255,255,255,0.2)' }
                  : { backgroundColor: 'white' },
              ]}
            >
              <Text style={styles.ingredientEmoji}>{item.emoji}</Text>
            </View>
            <Text
              style={[
                styles.ingredientName,
                isSelected ? { color: 'white' } : { color: '#1F2937' },
              ]}
              numberOfLines={1}
            >
              {item.name}
            </Text>
          </View>
          {isSelected && (
            <View style={styles.checkIconContainer}>
              <MaterialIcons name="check" size={16} color="#EA580C" />
            </View>
          )}
        </LinearGradient>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      {/* Hero Section */}
      <View style={styles.heroSection}>
        <View style={styles.kitchenIconContainer}>
          <Text style={styles.kitchenIcon}>🥘</Text>
        </View>
        <Text style={styles.kitchenTitle}>What's in your kitchen?</Text>
        <Text style={styles.kitchenSubtitle}>
          Select ingredients and we'll create a delicious multi-course meal
        </Text>
      </View>

      {/* List Container */}
      <View style={styles.listContainer}>
        <SectionList
          sections={sections}
          keyExtractor={(item, index) => item.id + index}
          ListHeaderComponent={
            <View style={styles.searchContainer}>
              <View style={styles.searchBarContainer}>
                <MaterialIcons
                  name="search"
                  size={24}
                  color="#9CA3AF"
                  style={styles.searchIcon}
                />
                <TextInput
                  placeholder="Search ingredients..."
                  value={searchQuery}
                  onChangeText={setSearchQuery}
                  style={styles.searchInput}
                />
              </View>

              {selectedIngredients.length > 0 && (
                <View style={styles.selectedCountContainer}>
                  <View style={styles.selectedCountBadge}>
                    <Text style={styles.selectedCountText}>
                      {selectedIngredients.length}
                    </Text>
                  </View>
                  <Text style={styles.selectedCountLabel}>
                    ingredients selected
                  </Text>
                  <TouchableOpacity
                    onPress={() => setSelectedIngredients([])}
                    style={styles.clearButton}
                  >
                    <Text style={styles.clearButtonText}>Clear</Text>
                  </TouchableOpacity>
                </View>
              )}
            </View>
          }
          renderItem={({ item, index, section }) => {
            if (index % 2 !== 0) return null;
            const nextItem = section.data[index + 1];
            return (
              <View style={styles.row}>
                <View style={styles.cardContainer}>
                  {renderIngredientCard({ item })}
                </View>
                {nextItem ? (
                  <View style={styles.cardContainer}>
                    {renderIngredientCard({ item: nextItem })}
                  </View>
                ) : (
                  <View style={styles.cardContainer} />
                )}
              </View>
            );
          }}
          renderSectionHeader={({ section: { title } }) => (
            <Text style={styles.categoryTitle}>{title}</Text>
          )}
          stickySectionHeadersEnabled={false}
          showsVerticalScrollIndicator={false}
          ListFooterComponent={<View style={{ height: 120 }} />}
          contentContainerStyle={styles.scrollContentContainer}
        />
      </View>

      {selectedIngredients.length > 0 && (
        <View style={styles.generateButtonOuterContainer}>
          <LinearGradient
            colors={['rgba(255, 255, 255, 0)', 'rgba(255, 255, 255, 1)']}
            style={styles.generateButtonGradient}
          >
            <TouchableOpacity onPress={handleGenerateMenu}>
              <LinearGradient
                colors={['#F97316', '#EA580C']}
                style={styles.generateButton}
              >
                <MaterialCommunityIcons name="sparkles" size={22} color="white" />
                <Text style={styles.generateButtonText}>Generate My Menu</Text>
              </LinearGradient>
            </TouchableOpacity>
          </LinearGradient>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // The main container is transparent to show the screen's gradient
  },
  heroSection: {
    paddingHorizontal: 20,
    paddingTop: 0, // This is now controlled by the main screen
    paddingBottom: 16,
    alignItems: 'center',
  },
  kitchenIconContainer: {
    width: 64,
    height: 64,
    borderRadius: 24,
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  kitchenIcon: {
    fontSize: 32,
  },
  kitchenTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 8,
  },
  kitchenSubtitle: {
    fontSize: 16,
    color: Colors.orange100,
    textAlign: 'center',
    paddingHorizontal: 16,
  },
  listContainer: {
    flex: 1,
    backgroundColor: 'white',
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
  },
  scrollContentContainer: {
    paddingBottom: 20,
  },
  searchContainer: {
    padding: 20,
    paddingBottom: 16,
  },
  searchBarContainer: {
    marginBottom: 16,
  },
  searchIcon: {
    position: 'absolute',
    left: 16,
    top: 17,
    zIndex: 1,
  },
  searchInput: {
    height: 58,
    backgroundColor: '#F3F4F6',
    borderRadius: 18,
    paddingLeft: 52,
    paddingRight: 16,
    fontSize: 16,
    color: Colors.darkGray,
  },
  selectedCountContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
    borderRadius: 18,
    padding: 8,
  },
  selectedCountBadge: {
    backgroundColor: Colors.primary,
    borderRadius: 12,
    width: 32,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  selectedCountText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  selectedCountLabel: {
    fontSize: 16,
    color: Colors.darkGray,
    flex: 1,
  },
  clearButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  clearButtonText: {
    color: Colors.primary,
    fontWeight: '600',
    fontSize: 16,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
  },
  cardContainer: {
    flex: 1,
    marginHorizontal: 4,
  },
  categoryTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.darkGray,
    paddingHorizontal: 20,
    marginTop: 8,
    marginBottom: 12,
  },
  ingredientCard: {
    flex: 1,
    borderRadius: 18,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 3,
  },
  ingredientCardGradient: {
    flex: 1,
    borderRadius: 18,
  },
  ingredientCardSelected: {
    transform: [{ scale: 1.05 }],
  },
  ingredientCardContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    gap: 12,
  },
  ingredientEmojiContainer: {
    width: 48,
    height: 48,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  ingredientEmoji: {
    fontSize: 24,
  },
  ingredientName: {
    flex: 1,
    fontSize: 15,
    fontWeight: '500',
  },
  checkIconContainer: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 24,
    height: 24,
    backgroundColor: 'white',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  generateButtonOuterContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 120,
    justifyContent: 'flex-end',
  },
  generateButtonGradient: {
    padding: 16,
    paddingTop: 32,
  },
  generateButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    height: 60,
    borderRadius: 20,
    gap: 12,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
  },
  generateButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
});