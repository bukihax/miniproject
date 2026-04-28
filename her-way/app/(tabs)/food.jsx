import { useState, useEffect } from 'react';
import { View, Text, ScrollView, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { usePhase } from '../../context/PhaseContext';
import { colors, spacing, radius, cardShadow } from '../../constants/theme';
import { dateKey } from '../../utils/phaseEngine';

const FOOD_DATA = {
  menstruation: {
    focus: 'Replenish & soothe',
    why: 'You lose iron through blood. Anti-inflammatory foods ease prostaglandin-driven cramps.',
    categories: [
      { label: 'Iron-rich', items: ['Spinach', 'Lentils', 'Red meat', 'Pumpkin seeds'], icon: '🥩' },
      { label: 'Anti-inflammatory', items: ['Ginger tea', 'Turmeric', 'Salmon', 'Walnuts'], icon: '🍵' },
      { label: 'Comfort', items: ['Dark chocolate 70%+', 'Banana', 'Oats'], icon: '🍫' },
    ],
    avoid: ['Caffeine (worsens cramps)', 'Salty snacks (bloating)', 'Alcohol'],
  },
  follicular: {
    focus: 'Build & energize',
    why: 'Estrogen peaks. Your liver needs support to metabolize it, and your gut thrives with probiotics.',
    categories: [
      { label: 'Fermented foods', items: ['Yogurt', 'Kimchi', 'Kombucha', 'Kefir'], icon: '🫙' },
      { label: 'Lean protein', items: ['Chicken', 'Eggs', 'Tofu', 'Quinoa'], icon: '🥚' },
      { label: 'Leafy greens', items: ['Kale', 'Arugula', 'Bok choy', 'Broccoli'], icon: '🥬' },
    ],
    avoid: ['Processed sugar', 'Heavy red meat'],
  },
  ovulation: {
    focus: 'Protect the egg',
    why: 'Antioxidants protect the egg from oxidative stress. Zinc supports healthy hormone release.',
    categories: [
      { label: 'Antioxidants', items: ['Blueberries', 'Pomegranate', 'Tomatoes', 'Bell peppers'], icon: '🫐' },
      { label: 'Zinc sources', items: ['Pumpkin seeds', 'Oysters', 'Chickpeas', 'Cashews'], icon: '🦪' },
      { label: 'Fiber', items: ['Flaxseed', 'Whole grains', 'Apples', 'Pears'], icon: '🍎' },
    ],
    avoid: ['Trans fats', 'Excess alcohol'],
  },
  luteal: {
    focus: 'Calm & steady',
    why: 'Progesterone drops near the end — magnesium reduces PMS, complex carbs stabilize serotonin.',
    categories: [
      { label: 'Magnesium', items: ['Dark chocolate', 'Avocado', 'Almonds', 'Spinach'], icon: '🥑' },
      { label: 'Complex carbs', items: ['Sweet potato', 'Brown rice', 'Oatmeal', 'Lentils'], icon: '🍠' },
      { label: 'Mood support', items: ['Salmon', 'Walnuts', 'Chamomile tea', 'Turkey'], icon: '🍣' },
    ],
    avoid: ['Caffeine (anxiety)', 'Refined sugar (mood crashes)', 'Alcohol'],
  },
};

const mealLogKey = () => `@meals:${dateKey()}`;

export default function FoodScreen() {
  const { phaseData } = usePhase();
  const [mealInput, setMealInput] = useState('');
  const [meals, setMeals] = useState([]);

  const phaseId    = phaseData?.phase?.id ?? 'menstruation';
  const phaseColor = phaseData?.phase?.color ?? colors.hotPink;
  const data       = FOOD_DATA[phaseId];

  useEffect(() => {
    AsyncStorage.getItem(mealLogKey()).then((stored) => {
      if (stored) setMeals(JSON.parse(stored));
    });
  }, []);

  async function addMeal() {
    const trimmed = mealInput.trim();
    if (!trimmed) return;
    const next = [{ text: trimmed, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }, ...meals];
    setMeals(next);
    setMealInput('');
    await AsyncStorage.setItem(mealLogKey(), JSON.stringify(next));
  }

  async function removeMeal(index) {
    const next = meals.filter((_, i) => i !== index);
    setMeals(next);
    await AsyncStorage.setItem(mealLogKey(), JSON.stringify(next));
  }

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView style={styles.screen} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Nutrition</Text>
        <Text style={[styles.focusLabel, { color: phaseColor }]}>Phase focus: {data.focus}</Text>

        <View style={[styles.whyCard, cardShadow()]}>
          <Text style={styles.whyText}>{data.why}</Text>
        </View>

        {data.categories.map((cat) => (
          <View key={cat.label} style={[styles.catCard, cardShadow()]}>
            <Text style={styles.catHeader}>{cat.icon}  {cat.label}</Text>
            <View style={styles.itemRow}>
              {cat.items.map((item) => (
                <View key={item} style={[styles.foodChip, { borderColor: phaseColor }]}>
                  <Text style={[styles.foodChipText, { color: phaseColor }]}>{item}</Text>
                </View>
              ))}
            </View>
          </View>
        ))}

        <View style={[styles.avoidCard, cardShadow()]}>
          <Text style={styles.avoidHeader}>⚠️  Limit this phase</Text>
          {data.avoid.map((item) => (
            <Text key={item} style={styles.avoidItem}>• {item}</Text>
          ))}
        </View>

        <Text style={styles.sectionLabel}>Today's meals</Text>
        <View style={styles.inputRow}>
          <TextInput
            style={[styles.input, { borderColor: phaseColor }]}
            placeholder="What did you eat?"
            placeholderTextColor={colors.subtext}
            value={mealInput}
            onChangeText={setMealInput}
            onSubmitEditing={addMeal}
            returnKeyType="done"
          />
          <TouchableOpacity style={[styles.addBtn, { backgroundColor: phaseColor }]} onPress={addMeal}>
            <Text style={styles.addBtnText}>Add</Text>
          </TouchableOpacity>
        </View>

        {meals.map((meal, i) => (
          <View key={i} style={[styles.mealEntry, cardShadow()]}>
            <View style={{ flex: 1 }}>
              <Text style={styles.mealText}>{meal.text}</Text>
              <Text style={styles.mealTime}>{meal.time}</Text>
            </View>
            <TouchableOpacity onPress={() => removeMeal(i)}>
              <Text style={styles.removeBtn}>✕</Text>
            </TouchableOpacity>
          </View>
        ))}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.lg, paddingTop: 56, paddingBottom: 40, gap: spacing.md },
  title: { fontFamily: 'DancingScript_700Bold', fontSize: 38, color: colors.hotPink },
  focusLabel: { fontFamily: 'Inter_600SemiBold', fontSize: 15 },
  whyCard: { backgroundColor: colors.surface, borderRadius: radius.md, padding: spacing.md },
  whyText: { fontFamily: 'Inter_400Regular', fontSize: 13, color: colors.subtext, lineHeight: 20 },
  catCard: { backgroundColor: colors.surface, borderRadius: radius.md, padding: spacing.md, gap: spacing.sm },
  catHeader: { fontFamily: 'Inter_600SemiBold', fontSize: 14, color: colors.text },
  itemRow: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs },
  foodChip: { borderWidth: 1, borderRadius: radius.full, paddingVertical: 3, paddingHorizontal: spacing.sm },
  foodChipText: { fontFamily: 'Inter_400Regular', fontSize: 12 },
  avoidCard: { backgroundColor: colors.surface, borderRadius: radius.md, padding: spacing.md, gap: spacing.xs },
  avoidHeader: { fontFamily: 'Inter_600SemiBold', fontSize: 14, color: colors.text },
  avoidItem: { fontFamily: 'Inter_400Regular', fontSize: 13, color: colors.subtext },
  sectionLabel: { fontFamily: 'Inter_600SemiBold', fontSize: 13, color: colors.subtext, textTransform: 'uppercase', letterSpacing: 1 },
  inputRow: { flexDirection: 'row', gap: spacing.sm },
  input: { flex: 1, backgroundColor: colors.surface, borderRadius: radius.md, borderWidth: 1, paddingHorizontal: spacing.md, paddingVertical: spacing.sm, color: colors.text, fontFamily: 'Inter_400Regular', fontSize: 14 },
  addBtn: { borderRadius: radius.md, paddingHorizontal: spacing.md, justifyContent: 'center' },
  addBtnText: { fontFamily: 'Inter_600SemiBold', fontSize: 14, color: colors.white },
  mealEntry: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.surface, borderRadius: radius.md, padding: spacing.md, gap: spacing.sm },
  mealText: { fontFamily: 'Inter_400Regular', fontSize: 14, color: colors.text },
  mealTime: { fontFamily: 'Inter_400Regular', fontSize: 11, color: colors.subtext, marginTop: 2 },
  removeBtn: { color: colors.subtext, fontSize: 16, padding: spacing.xs },
});
