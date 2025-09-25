import { PlaceHolderImages } from './placeholder-images';

export type User = {
  name: string;
  handle: string;
  avatarUrl: string;
};

export type PostCategory = 'Infrastructure' | 'Healthcare' | 'Education' | 'Environment' | 'Governance' | 'Other';

export type Post = {
  id: string;
  author: User;
  content: string;
  category: PostCategory;
  state: string;
  likes: number;
  comments: number;
  reposts: number;
  timestamp: Date;
};

const users: Record<string, User> = {
  user1: { name: 'Aarav Sharma', handle: '@aaravs', avatarUrl: PlaceHolderImages.find(p => p.id === 'avatar-1')?.imageUrl || '' },
  user2: { name: 'Diya Patel', handle: '@dpatel', avatarUrl: PlaceHolderImages.find(p => p.id === 'avatar-2')?.imageUrl || '' },
  user3: { name: 'Rohan Gupta', handle: '@rohan_g', avatarUrl: PlaceHolderImages.find(p => p.id === 'avatar-3')?.imageUrl || '' },
  user4: { name: 'Isha Singh', handle: '@isha.s', avatarUrl: PlaceHolderImages.find(p => p.id === 'avatar-4')?.imageUrl || '' },
  user5: { name: 'Vihaan Kumar', handle: '@vkumar', avatarUrl: PlaceHolderImages.find(p => p.id === 'avatar-5')?.imageUrl || '' },
};

export const posts: Post[] = [
  {
    id: 'post1',
    author: users.user1,
    content: "The main road connecting our village to the city is in a terrible state. It needs urgent repairs, especially before the monsoon season starts. Many accidents have happened recently.",
    category: 'Infrastructure',
    state: 'Maharashtra',
    likes: 1250,
    comments: 89,
    reposts: 230,
    timestamp: new Date('2024-05-20T10:00:00Z'),
  },
  {
    id: 'post2',
    author: users.user2,
    content: "There is no primary healthcare center in our locality. We have to travel 15km for even a basic check-up. We request the government to establish a PHC here.",
    category: 'Healthcare',
    state: 'Uttar Pradesh',
    likes: 2300,
    comments: 250,
    reposts: 550,
    timestamp: new Date('2024-05-21T11:30:00Z'),
  },
  {
    id: 'post3',
    author: users.user3,
    content: "The government school in our district lacks basic facilities like clean toilets and a library. The student-teacher ratio is also very high. This needs immediate attention.",
    category: 'Education',
    state: 'Rajasthan',
    likes: 980,
    comments: 65,
    reposts: 150,
    timestamp: new Date('2024-05-19T14:00:00Z'),
  },
  {
    id: 'post4',
    author: users.user4,
    content: "Illegal dumping of industrial waste into the river is causing severe pollution. We need stricter enforcement of environmental laws and a cleanup drive.",
    category: 'Environment',
    state: 'Gujarat',
    likes: 1800,
    comments: 150,
    reposts: 400,
    timestamp: new Date('2024-05-22T09:00:00Z'),
  },
  {
    id: 'post5',
    author: users.user5,
    content: "We need a transparent online system for tracking the status of our public grievances. The current offline system is slow and inefficient.",
    category: 'Governance',
    state: 'Karnataka',
    likes: 1500,
    comments: 120,
    reposts: 320,
    timestamp: new Date('2024-05-22T15:00:00Z'),
  },
  {
    id: 'post6',
    author: users.user1,
    content: "Public transportation in our area is unreliable. We request more frequent bus services, especially during peak hours to ease congestion.",
    category: 'Infrastructure',
    state: 'Tamil Nadu',
    likes: 750,
    comments: 45,
    reposts: 90,
    timestamp: new Date('2024-05-18T18:00:00Z'),
  },
];

export const statesAndUTs: string[] = [
  "Andaman and Nicobar Islands", "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar",
  "Chandigarh", "Chhattisgarh", "Dadra and Nagar Haveli and Daman and Diu", "Delhi", "Goa",
  "Gujarat", "Haryana", "Himachal Pradesh", "Jammu and Kashmir", "Jharkhand", "Karnataka",
  "Kerala", "Ladakh", "Lakshadweep", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya",
  "Mizoram", "Nagaland", "Odisha", "Puducherry", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu",
  "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal"
];
