export interface Skill {
  id: string;
  name: string;
  icon: string;
  color: string;
}

export interface User {
  id: string;
  name: string;
  avatar: string;
  skills: string[];
  wantedSkills: string[];
  rating: number;
  level: string;
  availability: string;
}

export interface Swap {
  id: string;
  userA: string;
  userB: string;
  skillA: string;
  skillB: string;
  status: 'pending' | 'active' | 'completed';
}
