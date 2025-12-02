import { GoogleGenerativeAI, HarmCategory, HarmBlockThreshold } from '@google/generative-ai';

// WARNING: It is not recommended to store API keys in your source code.
// You should use a more secure method to store your API key, such as environment variables.
const API_KEY = process.env.EXPO_PUBLIC_API_KEY;
const genAI = new GoogleGenerativeAI(API_KEY as string);

const model = genAI.getGenerativeModel({
  model: 'gemini-2.0-flash',
  safetySettings: [
    {
      category: HarmCategory.HARM_CATEGORY_HARASSMENT,
      threshold: HarmBlockThreshold.BLOCK_ONLY_HIGH,
    },
  ],
});

export interface Recipe {
    id: string;
    name: string;
    category: "appetizer" | "soup" | "main" | "dessert" | "drink";
    description: string;
    ingredients: string[];
    ingredientDetails: string[];
    instructions: string[];
    cookTime: string;
    servings: number;
}

export async function generateMenuWithAI(ingredients: string[]): Promise<{
  appetizer?: Recipe;
  soup?: Recipe;
  main?: Recipe;
  dessert?: Recipe;
  drink?: Recipe;
}> {
  const prompt = `
    You are a master chef. Based on the following ingredients, create a 5-course menu (appetizer, soup, main course, dessert, drink).
    Ingredients: ${ingredients.join(', ')}

    For each course, provide a recipe in the following JSON format.
    Do not include any text outside of the JSON response.

    The JSON response should be a single JSON object with the keys "appetizer", "soup", "main", "dessert", and "drink".
    Each key should have a value of a recipe object with the following structure:
    {
      "id": "a-unique-id-for-the-recipe",
      "name": "Recipe Name",
      "category": "appetizer" | "soup" | "main" | "dessert" | "drink",
      "description": "A short description of the recipe.",
      "ingredients": ["ingredient1-id", "ingredient2-id"],
      "ingredientDetails": ["1 cup of ingredient 1", "2 tbsp of ingredient 2"],
      "instructions": ["Step 1", "Step 2", "Step 3"],
      "cookTime": "X min",
      "servings": "Y"
    }

    - The "ingredients" array should only contain the ids of the ingredients you used from the provided list.
    - If you cannot create a recipe for a course with the given ingredients, you can omit the key for that course in the JSON response.
  `;

  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    console.log("AI Response Text:", text); // Log the raw response

    // Clean the response to ensure it's valid JSON
    const cleanedText = text.replace(/```json/g, '').replace(/```/g, '');
    
    try {
      const menu = JSON.parse(cleanedText);
      return menu;
    } catch (e) {
      console.error("Failed to parse JSON response:", e);
      console.log("Raw text that failed to parse:", cleanedText);
      return {}; // Return empty menu on parsing error
    }

  } catch (error) {
    console.error("Error generating menu with AI:", error);
    return {}; // Return empty menu on API error
  }
}