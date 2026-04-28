import { useState, useEffect } from 'react';
import { View, Text, ScrollView, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform, Modal } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { usePhase } from '../../context/PhaseContext';
import { colors, spacing, radius, cardShadow } from '../../constants/theme';
import { formatDate } from '../../utils/phaseEngine';

const RECORDS_KEY   = '@health_records';
const REMINDERS_KEY = '@reminders';

export default function RecordsScreen() {
  const { phaseData } = usePhase();
  const phaseColor = phaseData?.phase?.color ?? colors.hotPink;

  const [records, setRecords]             = useState([]);
  const [reminders, setReminders]         = useState([]);
  const [showAddRecord, setShowAddRecord]   = useState(false);
  const [showAddReminder, setShowAddReminder] = useState(false);

  useEffect(() => {
    Promise.all([AsyncStorage.getItem(RECORDS_KEY), AsyncStorage.getItem(REMINDERS_KEY)]).then(([r, rem]) => {
      if (r)   setRecords(JSON.parse(r));
      if (rem) setReminders(JSON.parse(rem));
    });
  }, []);

  async function saveRecord(record) {
    const next = [record, ...records];
    setRecords(next);
    await AsyncStorage.setItem(RECORDS_KEY, JSON.stringify(next));
  }

  async function saveReminder(reminder) {
    const next = [reminder, ...reminders];
    setReminders(next);
    await AsyncStorage.setItem(REMINDERS_KEY, JSON.stringify(next));
  }

  async function toggleReminder(index) {
    const next = reminders.map((r, i) => i === index ? { ...r, done: !r.done } : r);
    setReminders(next);
    await AsyncStorage.setItem(REMINDERS_KEY, JSON.stringify(next));
  }

  async function deleteRecord(index) {
    const next = records.filter((_, i) => i !== index);
    setRecords(next);
    await AsyncStorage.setItem(RECORDS_KEY, JSON.stringify(next));
  }

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView style={styles.screen} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Health Records</Text>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionLabel}>Appointments</Text>
          <TouchableOpacity onPress={() => setShowAddReminder(true)}>
            <Text style={[styles.addLink, { color: phaseColor }]}>+ Add</Text>
          </TouchableOpacity>
        </View>

        {reminders.length === 0 && <Text style={styles.empty}>No upcoming appointments</Text>}
        {reminders.map((rem, i) => (
          <TouchableOpacity key={i} style={[styles.reminderCard, rem.done && styles.reminderDone, cardShadow()]} onPress={() => toggleReminder(i)}>
            <Text style={[styles.checkBox, { color: phaseColor }]}>{rem.done ? '☑' : '☐'}</Text>
            <View style={{ flex: 1 }}>
              <Text style={[styles.reminderTitle, rem.done && styles.strikethrough]}>{rem.title}</Text>
              <Text style={styles.reminderDate}>{formatDate(new Date(rem.date))}</Text>
            </View>
          </TouchableOpacity>
        ))}

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionLabel}>Test Results</Text>
          <TouchableOpacity onPress={() => setShowAddRecord(true)}>
            <Text style={[styles.addLink, { color: phaseColor }]}>+ Add</Text>
          </TouchableOpacity>
        </View>

        {records.length === 0 && <Text style={styles.empty}>No records yet</Text>}
        {records.map((rec, i) => (
          <View key={i} style={[styles.recordCard, cardShadow()]}>
            <View style={styles.recordHeader}>
              <View style={{ flex: 1 }}>
                <Text style={[styles.recordType, { color: phaseColor }]}>{rec.type}</Text>
                <Text style={styles.recordDate}>{formatDate(new Date(rec.date))}</Text>
              </View>
              <TouchableOpacity onPress={() => deleteRecord(i)}>
                <Text style={styles.deleteBtn}>✕</Text>
              </TouchableOpacity>
            </View>
            {rec.notes ? <Text style={styles.recordNotes}>{rec.notes}</Text> : null}
          </View>
        ))}
      </ScrollView>

      <AddRecordModal visible={showAddRecord} phaseColor={phaseColor} onClose={() => setShowAddRecord(false)} onSave={saveRecord} />
      <AddReminderModal visible={showAddReminder} phaseColor={phaseColor} onClose={() => setShowAddReminder(false)} onSave={saveReminder} />
    </KeyboardAvoidingView>
  );
}

function AddRecordModal({ visible, phaseColor, onClose, onSave }) {
  const [type, setType]   = useState('');
  const [notes, setNotes] = useState('');
  const [date, setDate]   = useState(new Date());
  const [showPicker, setShowPicker] = useState(false);

  function handleSave() {
    if (!type.trim()) return;
    onSave({ type: type.trim(), notes: notes.trim(), date: date.toISOString() });
    setType(''); setNotes(''); setDate(new Date()); onClose();
  }

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={styles.modalOverlay}>
        <View style={styles.modalCard}>
          <Text style={styles.modalTitle}>Add Test Result</Text>
          <TextInput style={[styles.modalInput, { borderColor: phaseColor }]} placeholder="Type (e.g. Hormone panel)" placeholderTextColor={colors.subtext} value={type} onChangeText={setType} />
          <TextInput style={[styles.modalInput, styles.modalInputMulti, { borderColor: phaseColor }]} placeholder="Notes / results" placeholderTextColor={colors.subtext} value={notes} onChangeText={setNotes} multiline numberOfLines={3} />
          <TouchableOpacity onPress={() => setShowPicker(true)} style={styles.dateTrigger}>
            <Text style={[styles.dateLink, { color: phaseColor }]}>📅  {formatDate(date)}</Text>
          </TouchableOpacity>
          {showPicker && <DateTimePicker value={date} mode="date" display="default" onChange={(_, d) => { setShowPicker(false); if (d) setDate(d); }} />}
          <View style={styles.modalButtons}>
            <TouchableOpacity style={styles.cancelBtn} onPress={onClose}><Text style={styles.cancelText}>Cancel</Text></TouchableOpacity>
            <TouchableOpacity style={[styles.saveBtn, { backgroundColor: phaseColor }]} onPress={handleSave}><Text style={styles.saveBtnText}>Save</Text></TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

function AddReminderModal({ visible, phaseColor, onClose, onSave }) {
  const [title, setTitle] = useState('');
  const [date, setDate]   = useState(new Date());
  const [showPicker, setShowPicker] = useState(false);

  function handleSave() {
    if (!title.trim()) return;
    onSave({ title: title.trim(), date: date.toISOString(), done: false });
    setTitle(''); setDate(new Date()); onClose();
  }

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={styles.modalOverlay}>
        <View style={styles.modalCard}>
          <Text style={styles.modalTitle}>Add Appointment</Text>
          <TextInput style={[styles.modalInput, { borderColor: phaseColor }]} placeholder="e.g. OB-GYN checkup" placeholderTextColor={colors.subtext} value={title} onChangeText={setTitle} />
          <TouchableOpacity onPress={() => setShowPicker(true)} style={styles.dateTrigger}>
            <Text style={[styles.dateLink, { color: phaseColor }]}>📅  {formatDate(date)}</Text>
          </TouchableOpacity>
          {showPicker && <DateTimePicker value={date} mode="date" display="default" onChange={(_, d) => { setShowPicker(false); if (d) setDate(d); }} />}
          <View style={styles.modalButtons}>
            <TouchableOpacity style={styles.cancelBtn} onPress={onClose}><Text style={styles.cancelText}>Cancel</Text></TouchableOpacity>
            <TouchableOpacity style={[styles.saveBtn, { backgroundColor: phaseColor }]} onPress={handleSave}><Text style={styles.saveBtnText}>Save</Text></TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.lg, paddingTop: 56, paddingBottom: 40, gap: spacing.md },
  title: { fontFamily: 'DancingScript_700Bold', fontSize: 38, color: colors.hotPink },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  sectionLabel: { fontFamily: 'Inter_600SemiBold', fontSize: 13, color: colors.subtext, textTransform: 'uppercase', letterSpacing: 1 },
  addLink: { fontFamily: 'Inter_600SemiBold', fontSize: 14 },
  empty: { fontFamily: 'Inter_400Regular', fontSize: 13, color: colors.subtext, fontStyle: 'italic' },
  reminderCard: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, backgroundColor: colors.surface, borderRadius: radius.md, padding: spacing.md },
  reminderDone: { opacity: 0.5 },
  checkBox: { fontSize: 22 },
  reminderTitle: { fontFamily: 'Inter_600SemiBold', fontSize: 14, color: colors.text },
  strikethrough: { textDecorationLine: 'line-through', color: colors.subtext },
  reminderDate: { fontFamily: 'Inter_400Regular', fontSize: 12, color: colors.subtext, marginTop: 2 },
  recordCard: { backgroundColor: colors.surface, borderRadius: radius.md, padding: spacing.md, gap: spacing.sm },
  recordHeader: { flexDirection: 'row', alignItems: 'flex-start' },
  recordType: { fontFamily: 'Inter_600SemiBold', fontSize: 15 },
  recordDate: { fontFamily: 'Inter_400Regular', fontSize: 12, color: colors.subtext, marginTop: 2 },
  deleteBtn: { color: colors.subtext, fontSize: 16, padding: spacing.xs },
  recordNotes: { fontFamily: 'Inter_400Regular', fontSize: 13, color: colors.subtext, lineHeight: 20 },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'flex-end' },
  modalCard: { backgroundColor: colors.surface, borderTopLeftRadius: radius.lg, borderTopRightRadius: radius.lg, padding: spacing.lg, gap: spacing.md },
  modalTitle: { fontFamily: 'DancingScript_700Bold', fontSize: 28, color: colors.text },
  modalInput: { backgroundColor: colors.background, borderWidth: 1, borderRadius: radius.md, paddingHorizontal: spacing.md, paddingVertical: spacing.sm, color: colors.text, fontFamily: 'Inter_400Regular', fontSize: 14 },
  modalInputMulti: { textAlignVertical: 'top', minHeight: 80 },
  dateTrigger: { paddingVertical: spacing.xs },
  dateLink: { fontFamily: 'Inter_600SemiBold', fontSize: 14 },
  modalButtons: { flexDirection: 'row', gap: spacing.sm },
  cancelBtn: { flex: 1, borderRadius: radius.md, borderWidth: 1, borderColor: colors.border, padding: spacing.sm, alignItems: 'center' },
  cancelText: { fontFamily: 'Inter_600SemiBold', fontSize: 14, color: colors.subtext },
  saveBtn: { flex: 1, borderRadius: radius.md, padding: spacing.sm, alignItems: 'center' },
  saveBtnText: { fontFamily: 'Inter_600SemiBold', fontSize: 14, color: colors.white },
});
