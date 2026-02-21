export type SkillCategory =
  | 'animation'
  | 'editing'
  | 'music'
  | 'writing'
  | 'design'
  | 'programming'
  | '3d';

export type ProjectStatus = 'draft' | 'locked' | 'published' | 'archived';

export interface UserProfile {
  id: string;
  username: string;
  bio: string;
  skillCategories: SkillCategory[];
  credibilityScore: number;
  contributionIndex: number;
}

export interface SkillProgressNode {
  skill: SkillCategory;
  complexityScore: number;
  peerRating: number;
  milestoneCount: number;
}

export interface ProjectInput {
  title: string;
  description: string;
  mediaUrls: string[];
  skillCategory: SkillCategory;
  complexityIndex: number;
}
