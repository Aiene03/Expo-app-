import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { generateMenuWithAI, Recipe } from '../services/ai';
import { generateMenuHtml } from '../services/pdf';
import RecipeCard from './RecipeCard';


interface MenuDisplayProps {
  selectedIngredients: string[];
}

const COURSE_CONFIG = [
  { key: 'appetizer', label: 'Appetizer', emoji: '🥗', colors: ['#22C55E', '#16A34A'] },
  { key: 'soup', label: 'Soup', emoji: '🍜', colors: ['#F59E0B', '#D97706'] },
  { key: 'main', label: 'Main Course', emoji: '🍽️', colors: ['#F97316', '#EA580C'] },
  { key: 'dessert', label: 'Dessert', emoji: '🍰', colors: ['#EC4899', '#DB2777'] },
  { key: 'drink', label: 'Beverage', emoji: '🥤', colors: ['#3B82F6', '#2563EB'] },
];

export type Menu = {
    appetizer?: Recipe;
    soup?: Recipe;
    main?: Recipe;
    dessert?: Recipe;
    drink?: Recipe;
  }

export default function MenuDisplay({ selectedIngredients }: MenuDisplayProps) {
  const [menu, setMenu] = useState<Menu>({});
  const [loading, setLoading] = useState(false);

  const handleExport = async () => {
    const html = generateMenuHtml(menu);
    const { uri } = await Print.printToFileAsync({ html });
    await Sharing.shareAsync(uri);
  };

  const generate = useCallback(async () => {
    if (selectedIngredients.length > 0) {
        setLoading(true);
        const aiMenu = await generateMenuWithAI(selectedIngredients);
        setMenu(aiMenu);
        setLoading(false);
    } else {
        setMenu({});
    }
  }, [selectedIngredients]);

  useEffect(() => {
    generate();
  }, [generate]);

  if (loading) {
    return (
        <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#F97316" />
            <Text style={styles.loadingText}>Generating your menu...</Text>
        </View>
    )
  }

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollViewContent}>
        {/* Header Card */}
        <View style={styles.headerCard}>
          <View style={styles.headerCardContent}>
            <LinearGradient
              colors={['#F97316', '#EA580C']}
              style={styles.headerIconContainer}
            >
              <MaterialCommunityIcons name="sparkles" size={24} color="white" />
            </LinearGradient>
            <View style={{flex: 1}}>
              <Text style={styles.headerTitle}>Your Menu</Text>
              <Text style={styles.headerSubtitle}>
                {selectedIngredients.length} ingredients matched
              </Text>
            </View>
            <TouchableOpacity onPress={generate}>
                <MaterialCommunityIcons name="refresh" size={24} color="#1F2937" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Menu Courses */}
        <View style={styles.coursesContainer}>
          {COURSE_CONFIG.map(({ key, label, emoji, colors }, index) => {
            const recipe = menu[key as keyof typeof menu];
            if (!recipe) return null;

            return (
              <View key={key} style={styles.course}>
                {/* Course Header */}
                <View style={styles.courseHeader}>
                  <LinearGradient colors={colors} style={styles.courseIconContainer}>
                    <Text style={styles.courseEmoji}>{emoji}</Text>
                  </LinearGradient>
                  <View>
                    <Text style={styles.courseSubtitle}>Course {index + 1}</Text>
                    <Text style={styles.courseTitle}>{label}</Text>
                  </View>
                </View>
                
                <RecipeCard recipe={recipe} selectedIngredients={selectedIngredients} />
              </View>
            );
          })}
        </View>
      </ScrollView>

      {/* Export Button */}
      <TouchableOpacity style={styles.exportButton} onPress={handleExport}>
          <MaterialCommunityIcons name="export" size={24} color="white" />
          <Text style={styles.exportButtonText}>Export to PDF</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
    container: {
        flex: 1, // Make the container fill the available space
        padding: 16,
        paddingBottom: 0, // Remove bottom padding from container
    },
    scrollViewContent: {
        flex: 1, // Make the ScrollView fill the available space
        paddingBottom: 100, // Reserve space for the fixed button at the bottom
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    loadingText: {
        marginTop: 16,
        fontSize: 16,
        color: 'white',
    },
    headerCard: {
        backgroundColor: 'white',
        borderRadius: 24,
        padding: 24,
        marginTop: 8,
        marginBottom: 16,
    },
    headerCardContent: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    headerIconContainer: {
        width: 48,
        height: 48,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#1F2937',
    },
    headerSubtitle: {
        fontSize: 14,
        color: '#6B7280',
    },
    coursesContainer: {
        gap: 16,
        paddingBottom: 24,
    },
    course: {},
    courseHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        marginBottom: 12,
        paddingHorizontal: 8,
    },
    courseIconContainer: {
        width: 40,
        height: 40,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
    },
    courseEmoji: {
        fontSize: 18,
    },
    courseSubtitle: {
        fontSize: 12,
        color: 'rgba(255, 255, 255, 0.8)',
    },
    courseTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: 'white',
    },
    exportButton: {
        position: 'absolute', // Fixed position
        bottom: 16, // Adjust as needed
        left: 16,
        right: 16,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#1F2937',
        borderRadius: 16,
        paddingVertical: 16,
        gap: 8,
        zIndex: 1, // Ensure the button is above other content
    },
    exportButtonText: {
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold',
    },
});
