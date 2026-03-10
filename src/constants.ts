import { Skill, User } from './types';

export const SKILLS: Skill[] = [
  { id: '1', name: 'Design', icon: 'Palette', color: '#3b82f6' },
  { id: '2', name: 'Coding', icon: 'Code', color: '#8b5cf6' },
  { id: '3', name: 'Photography', icon: 'Camera', color: '#06b6d4' },
  { id: '4', name: 'Music', icon: 'Music', color: '#ec4899' },
  { id: '5', name: 'Marketing', icon: 'TrendingUp', color: '#10b981' },
  { id: '6', name: 'Video', icon: 'Video', color: '#f59e0b' },
];

export const USERS: User[] = [
  {
    id: 'u1',
    name: 'Alex Rivera',
    avatar: 'https://picsum.photos/seed/alex/200',
    skills: ['1', '6'],
    wantedSkills: ['2'],
    rating: 4.9,
    level: 'Expert',
    availability: '10h/week',
  },
  {
    id: 'u2',
    name: 'Sarah Chen',
    avatar: 'https://picsum.photos/seed/sarah/200',
    skills: ['2'],
    wantedSkills: ['1', '3'],
    rating: 4.8,
    level: 'Senior',
    availability: '5h/week',
  },
  {
    id: 'u3',
    name: 'Marcus Thorne',
    avatar: 'https://picsum.photos/seed/marcus/200',
    skills: ['3', '4'],
    wantedSkills: ['5'],
    rating: 4.7,
    level: 'Professional',
    availability: '15h/week',
  },
  {
    id: 'u4',
    name: 'Elena Vance',
    avatar: 'https://picsum.photos/seed/elena/200',
    skills: ['5'],
    wantedSkills: ['2', '6'],
    rating: 5.0,
    level: 'Master',
    availability: '8h/week',
  },
];
