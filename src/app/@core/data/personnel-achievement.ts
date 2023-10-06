export interface PersonnelAchievementModel {
  staff_achievement_id: number;
  staff_id: number;
  achievement: string;
  event_name?: string;
  year?: number;
  description?: string;
}
