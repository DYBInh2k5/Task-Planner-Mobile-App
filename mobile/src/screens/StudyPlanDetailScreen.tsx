import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import {
  Card,
  Title,
  Paragraph,
  Button,
  TextInput,
  FAB,
  List,
  IconButton,
  ProgressBar,
  Chip,
} from 'react-native-paper';
import DatePicker from 'react-native-date-picker';
import { studyPlanAPI } from '../services/api';
import { theme } from '../theme';

interface Props {
  route: any;
  navigation: any;
}

export default function StudyPlanDetailScreen({ route, navigation }: Props) {
  const { plan, isNew } = route.params || {};
  const [isEditing, setIsEditing] = useState(isNew || false);
  const [showStartDatePicker, setShowStartDatePicker] = useState(false);
  const [showEndDatePicker, setShowEndDatePicker] = useState(false);
  const [showSessionModal, setShowSessionModal] = useState(false);
  
  const [formData, setFormData] = useState({
    title: plan?.title || '',
    description: plan?.description || '',
    subject: plan?.subject || '',
    startDate: plan?.startDate ? new Date(plan.startDate) : new Date(),
    endDate: plan?.endDate ? new Date(plan.endDate) : new Date(),
    dailyGoal: plan?.dailyGoal?.toString() || '60',
  });

  const [currentPlan, setCurrentPlan] = useState(plan);
  const [newSession, setNewSession] = useState({
    topic: '',
    duration: '30',
  });

  const handleSave = async () => {
    if (!formData.title.trim() || !formData.subject.trim()) {
      Alert.alert('Lỗi', 'Vui lòng nhập đầy đủ thông tin');
      return;
    }

    try {
      const planData = {
        ...formData,
        dailyGoal: parseInt(formData.dailyGoal) || 60,
        startDate: formData.startDate.toISOString(),
        endDate: formData.endDate.toISOString(),
      };

      let response;
      if (isNew) {
        response = await studyPlanAPI.createStudyPlan(planData);
        setCurrentPlan(response.data);
        navigation.setParams({ plan: response.data, isNew: false });
      } else {
        response = await studyPlanAPI.updateStudyPlan(currentPlan.id, planData);
        setCurrentPlan(response.data);
      }
      
      setIsEditing(false);
      Alert.alert('Thành công', isNew ? 'Đã tạo kế hoạch mới' : 'Đã cập nhật kế hoạch');
    } catch (error: any) {
      Alert.alert('Lỗi', error.response?.data?.error || 'Có lỗi xảy ra');
    }
  };

  const handleAddSession = async () => {
    if (!newSession.topic.trim()) {
      Alert.alert('Lỗi', 'Vui lòng nhập chủ đề');
      return;
    }

    try {
      const sessionData = {
        topic: newSession.topic,
        duration: parseInt(newSession.duration) || 30,
      };

      await studyPlanAPI.addSession(currentPlan.id, sessionData);
      
      // Refresh plan data
      const response = await studyPlanAPI.getStudyPlans();
      const updatedPlan = response.data.studyPlans.find((p: any) => p.id === currentPlan.id);
      setCurrentPlan(updatedPlan);
      
      setNewSession({ topic: '', duration: '30' });
      setShowSessionModal(false);
      Alert.alert('Thành công', 'Đã thêm phiên học mới');
    } catch (error: any) {
      Alert.alert('Lỗi', error.response?.data?.error || 'Có lỗi xảy ra');
    }
  };

  const handleCompleteSession = async (sessionId: number) => {
    try {
      await studyPlanAPI.completeSession(currentPlan.id, sessionId);
      
      // Refresh plan data
      const response = await studyPlanAPI.getStudyPlans();
      const updatedPlan = response.data.studyPlans.find((p: any) => p.id === currentPlan.id);
      setCurrentPlan(updatedPlan);
      
      Alert.alert('Thành công', 'Đã hoàn thành phiên học');
    } catch (error: any) {
      Alert.alert('Lỗi', error.response?.data?.error || 'Có lỗi xảy ra');
    }
  };

  const getProgressPercentage = () => {
    if (!currentPlan?.progress || currentPlan.progress.totalSessions === 0) return 0;
    return currentPlan.progress.completedSessions / currentPlan.progress.totalSessions;
  };

  if (isEditing) {
    return (
      <ScrollView style={styles.container}>
        <Card style={styles.card}>
          <Card.Content>
            <Title>{isNew ? 'Tạo kế hoạch học tập' : 'Chỉnh sửa kế hoạch'}</Title>
            
            <TextInput
              label="Tiêu đề *"
              value={formData.title}
              onChangeText={(text) => setFormData({ ...formData, title: text })}
              mode="outlined"
              style={styles.input}
            />

            <TextInput
              label="Môn học *"
              value={formData.subject}
              onChangeText={(text) => setFormData({ ...formData, subject: text })}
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
              label="Mục tiêu hàng ngày (phút)"
              value={formData.dailyGoal}
              onChangeText={(text) => setFormData({ ...formData, dailyGoal: text })}
              mode="outlined"
              keyboardType="numeric"
              style={styles.input}
            />

            <Button
              mode="outlined"
              onPress={() => setShowStartDatePicker(true)}
              style={styles.input}
              icon="calendar"
            >
              Ngày bắt đầu: {formData.startDate.toLocaleDateString('vi-VN')}
            </Button>

            <Button
              mode="outlined"
              onPress={() => setShowEndDatePicker(true)}
              style={styles.input}
              icon="calendar"
            >
              Ngày kết thúc: {formData.endDate.toLocaleDateString('vi-VN')}
            </Button>

            <View style={styles.actions}>
              <Button
                mode="outlined"
                onPress={() => isNew ? navigation.goBack() : setIsEditing(false)}
                style={styles.button}
              >
                Hủy
              </Button>
              <Button
                mode="contained"
                onPress={handleSave}
                style={styles.button}
              >
                {isNew ? 'Tạo mới' : 'Lưu'}
              </Button>
            </View>
          </Card.Content>
        </Card>

        <DatePicker
          modal
          open={showStartDatePicker}
          date={formData.startDate}
          mode="date"
          onConfirm={(date) => {
            setShowStartDatePicker(false);
            setFormData({ ...formData, startDate: date });
          }}
          onCancel={() => setShowStartDatePicker(false)}
        />

        <DatePicker
          modal
          open={showEndDatePicker}
          date={formData.endDate}
          mode="date"
          onConfirm={(date) => {
            setShowEndDatePicker(false);
            setFormData({ ...formData, endDate: date });
          }}
          onCancel={() => setShowEndDatePicker(false)}
        />
      </ScrollView>
    );
  }

  if (!currentPlan) {
    return (
      <View style={styles.container}>
        <Paragraph>Không tìm thấy kế hoạch học tập</Paragraph>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Card style={styles.card}>
        <Card.Content>
          <View style={styles.header}>
            <View style={styles.titleContainer}>
              <Title style={styles.title}>{currentPlan.title}</Title>
              <Chip mode="outlined" style={styles.subjectChip}>
                {currentPlan.subject}
              </Chip>
            </View>
            <IconButton
              icon="pencil"
              onPress={() => setIsEditing(true)}
            />
          </View>

          {currentPlan.description && (
            <Paragraph style={styles.description}>
              {currentPlan.description}
            </Paragraph>
          )}

          <View style={styles.progressContainer}>
            <View style={styles.progressInfo}>
              <Paragraph style={styles.progressText}>
                Tiến độ: {currentPlan.progress.completedSessions}/{currentPlan.progress.totalSessions} phiên
              </Paragraph>
              <Paragraph style={styles.progressText}>
                {Math.round(getProgressPercentage() * 100)}%
              </Paragraph>
            </View>
            <ProgressBar
              progress={getProgressPercentage()}
              color={theme.colors.primary}
              style={styles.progressBar}
            />
          </View>

          <View style={styles.statsContainer}>
            <View style={styles.statItem}>
              <Paragraph style={styles.statLabel}>Mục tiêu hàng ngày</Paragraph>
              <Paragraph style={styles.statValue}>{currentPlan.dailyGoal} phút</Paragraph>
            </View>
            <View style={styles.statItem}>
              <Paragraph style={styles.statLabel}>Đã học</Paragraph>
              <Paragraph style={styles.statValue}>{currentPlan.progress.studiedMinutes} phút</Paragraph>
            </View>
          </View>
        </Card.Content>
      </Card>

      <Card style={styles.card}>
        <Card.Content>
          <Title>Phiên học</Title>
          
          {currentPlan.sessions && currentPlan.sessions.length > 0 ? (
            currentPlan.sessions.map((session: any, index: number) => (
              <List.Item
                key={session.id || index}
                title={session.topic}
                description={`${session.duration} phút`}
                left={(props) => (
                  <List.Icon
                    {...props}
                    icon={session.completed ? "check-circle" : "circle-outline"}
                    color={session.completed ? theme.colors.success : theme.colors.text}
                  />
                )}
                right={(props) => (
                  !session.completed && (
                    <IconButton
                      {...props}
                      icon="check"
                      onPress={() => handleCompleteSession(session.id)}
                    />
                  )
                )}
                style={[
                  styles.sessionItem,
                  session.completed && styles.completedSession
                ]}
              />
            ))
          ) : (
            <Paragraph style={styles.emptyText}>
              Chưa có phiên học nào. Thêm phiên học đầu tiên!
            </Paragraph>
          )}
        </Card.Content>
      </Card>

      {showSessionModal && (
        <Card style={styles.sessionModal}>
          <Card.Content>
            <Title>Thêm phiên học</Title>
            
            <TextInput
              label="Chủ đề *"
              value={newSession.topic}
              onChangeText={(text) => setNewSession({ ...newSession, topic: text })}
              mode="outlined"
              style={styles.input}
            />

            <TextInput
              label="Thời gian (phút)"
              value={newSession.duration}
              onChangeText={(text) => setNewSession({ ...newSession, duration: text })}
              mode="outlined"
              keyboardType="numeric"
              style={styles.input}
            />

            <View style={styles.actions}>
              <Button
                mode="outlined"
                onPress={() => setShowSessionModal(false)}
                style={styles.button}
              >
                Hủy
              </Button>
              <Button
                mode="contained"
                onPress={handleAddSession}
                style={styles.button}
              >
                Thêm
              </Button>
            </View>
          </Card.Content>
        </Card>
      )}

      <FAB
        style={styles.fab}
        icon="plus"
        onPress={() => setShowSessionModal(true)}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  card: {
    margin: 16,
    elevation: 4,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  titleContainer: {
    flex: 1,
  },
  title: {
    fontSize: 20,
    marginBottom: 8,
  },
  subjectChip: {
    alignSelf: 'flex-start',
  },
  description: {
    marginTop: 8,
    fontSize: 16,
    lineHeight: 24,
  },
  progressContainer: {
    marginTop: 16,
  },
  progressInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  progressText: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  progressBar: {
    height: 8,
    borderRadius: 4,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 16,
  },
  statItem: {
    alignItems: 'center',
  },
  statLabel: {
    fontSize: 12,
    color: theme.colors.text,
  },
  statValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: theme.colors.primary,
  },
  sessionItem: {
    paddingVertical: 8,
  },
  completedSession: {
    opacity: 0.6,
  },
  emptyText: {
    textAlign: 'center',
    fontStyle: 'italic',
    color: theme.colors.text,
    marginVertical: 16,
  },
  sessionModal: {
    margin: 16,
    elevation: 8,
  },
  input: {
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
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 0,
    backgroundColor: theme.colors.primary,
  },
});