import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import {
  Modal,
  Portal,
  Card,
  Title,
  TextInput,
  Button,
  Chip,
  ActivityIndicator,
} from 'react-native-paper';
import DatePicker from 'react-native-date-picker';
import { useTaskStore } from '../stores/taskStore';
import { theme } from '../theme';

interface Props {
  visible: boolean;
  onDismiss: () => void;
  onSuccess: () => void;
  task?: any;
}

export default function TaskFormModal({ visible, onDismiss, onSuccess, task }: Props) {
  const { createTask, updateTask } = useTaskStore();
  const [isLoading, setIsLoading] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);
  
  const [formData, setFormData] = useState({
    title: task?.title || '',
    description: task?.description || '',
    priority: task?.priority || 'medium',
    category: task?.category || 'personal',
    dueDate: task?.dueDate ? new Date(task.dueDate) : null,
    estimatedTime: task?.estimatedTime?.toString() || '30',
  });

  const priorities = [
    { key: 'low', label: 'Thấp', color: theme.colors.success },
    { key: 'medium', label: 'Trung bình', color: theme.colors.warning },
    { key: 'high', label: 'Cao', color: '#FF9800' },
    { key: 'urgent', label: 'Khẩn cấp', color: theme.colors.error },
  ];

  const categories = [
    { key: 'work', label: 'Công việc' },
    { key: 'personal', label: 'Cá nhân' },
    { key: 'study', label: 'Học tập' },
    { key: 'health', label: 'Sức khỏe' },
    { key: 'other', label: 'Khác' },
  ];

  const handleSubmit = async () => {
    if (!formData.title.trim()) {
      Alert.alert('Lỗi', 'Vui lòng nhập tiêu đề công việc');
      return;
    }

    setIsLoading(true);
    try {
      const taskData = {
        ...formData,
        estimatedTime: parseInt(formData.estimatedTime) || 30,
        dueDate: formData.dueDate?.toISOString(),
      };

      if (task) {
        await updateTask(task.id, taskData);
      } else {
        await createTask(taskData);
      }
      
      onSuccess();
    } catch (error) {
      // Error handled in store
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Portal>
      <Modal
        visible={visible}
        onDismiss={onDismiss}
        contentContainerStyle={styles.modal}
      >
        <Card>
          <Card.Content>
            <Title>{task ? 'Sửa công việc' : 'Thêm công việc mới'}</Title>
            
            <ScrollView style={styles.form}>
              <TextInput
                label="Tiêu đề *"
                value={formData.title}
                onChangeText={(text) => setFormData({ ...formData, title: text })}
                mode="outlined"
                style={styles.input}
              />

              <TextInput
                label="Mô tả"
                value={formData.description}
                onChangeText={(text) => setFormData({ ...formData, description: text })}
                mode="outlined"
                multiline
                numberOfLines={3}
                style={styles.input}
              />

              <TextInput
                label="Thời gian ước tính (phút)"
                value={formData.estimatedTime}
                onChangeText={(text) => setFormData({ ...formData, estimatedTime: text })}
                mode="outlined"
                keyboardType="numeric"
                style={styles.input}
              />

              <View style={styles.section}>
                <Title style={styles.sectionTitle}>Độ ưu tiên</Title>
                <View style={styles.chipContainer}>
                  {priorities.map((priority) => (
                    <Chip
                      key={priority.key}
                      mode={formData.priority === priority.key ? 'flat' : 'outlined'}
                      selected={formData.priority === priority.key}
                      onPress={() => setFormData({ ...formData, priority: priority.key })}
                      style={[
                        styles.chip,
                        formData.priority === priority.key && { backgroundColor: priority.color }
                      ]}
                      textStyle={formData.priority === priority.key ? { color: 'white' } : {}}
                    >
                      {priority.label}
                    </Chip>
                  ))}
                </View>
              </View>

              <View style={styles.section}>
                <Title style={styles.sectionTitle}>Danh mục</Title>
                <View style={styles.chipContainer}>
                  {categories.map((category) => (
                    <Chip
                      key={category.key}
                      mode={formData.category === category.key ? 'flat' : 'outlined'}
                      selected={formData.category === category.key}
                      onPress={() => setFormData({ ...formData, category: category.key })}
                      style={styles.chip}
                    >
                      {category.label}
                    </Chip>
                  ))}
                </View>
              </View>

              <Button
                mode="outlined"
                onPress={() => setShowDatePicker(true)}
                style={styles.input}
                icon="calendar"
              >
                {formData.dueDate 
                  ? `Hạn: ${formData.dueDate.toLocaleDateString('vi-VN')}`
                  : 'Chọn hạn hoàn thành'
                }
              </Button>

              {formData.dueDate && (
                <Button
                  mode="text"
                  onPress={() => setFormData({ ...formData, dueDate: null })}
                  style={styles.clearDateButton}
                >
                  Xóa hạn
                </Button>
              )}
            </ScrollView>

            <View style={styles.actions}>
              <Button
                mode="outlined"
                onPress={onDismiss}
                style={styles.button}
                disabled={isLoading}
              >
                Hủy
              </Button>
              <Button
                mode="contained"
                onPress={handleSubmit}
                style={styles.button}
                disabled={isLoading}
              >
                {isLoading ? (
                  <ActivityIndicator color="white" />
                ) : (
                  task ? 'Cập nhật' : 'Tạo mới'
                )}
              </Button>
            </View>
          </Card.Content>
        </Card>

        <DatePicker
          modal
          open={showDatePicker}
          date={formData.dueDate || new Date()}
          mode="date"
          onConfirm={(date) => {
            setShowDatePicker(false);
            setFormData({ ...formData, dueDate: date });
          }}
          onCancel={() => setShowDatePicker(false)}
        />
      </Modal>
    </Portal>
  );
}

const styles = StyleSheet.create({
  modal: {
    margin: 20,
    maxHeight: '90%',
  },
  form: {
    maxHeight: 400,
  },
  input: {
    marginBottom: 16,
  },
  section: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 16,
    marginBottom: 8,
  },
  chipContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  chip: {
    marginRight: 8,
    marginBottom: 8,
  },
  clearDateButton: {
    marginTop: -8,
    marginBottom: 16,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 16,
  },
  button: {
    flex: 1,
    marginHorizontal: 4,
  },
});