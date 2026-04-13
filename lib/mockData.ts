export interface Project {
  id: string;
  title: string;
  description: string;
  fullDescription: string;
  goal: number;
  raised: number;
  dripRate: number;
  category: string;
  location: string;
  imageUrl: string;
}

export interface DripCard {
  id: string;
  projectId: string;
  recipientName: string;
  amount: number;
  frequency: string;
  status: 'active' | 'paused';
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  location: string;
  joinedDate: string;
  contributions: Contribution[];
  activity: Activity[];
}

export interface Contribution {
  id: string;
  projectName: string;
  amount: number;
  date: string;
  status: string;
}

export interface Activity {
  id: string;
  action: string;
  target: string;
  date: string;
}

export const projects: Project[] = [
  {
    id: '1',
    title: 'Clean Water Initiative',
    description:
      'Providing clean drinking water to rural communities in Kenya.',
    fullDescription:
      'This project aims to install water filtration systems in 10 rural villages in Kenya, providing over 5,000 people with access to clean drinking water. The drip mechanism allows donors to provide consistent monthly support for maintenance and operations.',
    goal: 50000,
    raised: 32500,
    dripRate: 50,
    category: 'Water',
    location: 'Kenya',
    imageUrl: '/images/water.jpg',
  },
  {
    id: '2',
    title: 'Education Fund',
    description: 'Supporting scholarships for underprivileged students.',
    fullDescription:
      'Our education fund provides full scholarships for students from low-income families. Your streaming donations help cover tuition, books, and living expenses for deserving students.',
    goal: 100000,
    raised: 67800,
    dripRate: 100,
    category: 'Education',
    location: 'Global',
    imageUrl: '/images/education.jpg',
  },
  {
    id: '3',
    title: 'Healthcare Access',
    description: 'Mobile clinics for remote areas.',
    fullDescription:
      'This project funds mobile healthcare clinics that travel to remote areas, providing basic medical care, vaccinations, and health education to communities without access to hospitals.',
    goal: 75000,
    raised: 41200,
    dripRate: 75,
    category: 'Healthcare',
    location: 'India',
    imageUrl: '/images/healthcare.jpg',
  },
  {
    id: '4',
    title: 'Food Security',
    description: 'Sustainable farming equipment for smallholder farmers.',
    fullDescription:
      'We provide tools and training to smallholder farmers to increase crop yields and ensure food security in vulnerable regions.',
    goal: 40000,
    raised: 18900,
    dripRate: 40,
    category: 'Agriculture',
    location: 'Ethiopia',
    imageUrl: '/images/farming.jpg',
  },
  {
    id: '5',
    title: 'Emergency Relief',
    description: 'Rapid response to natural disasters.',
    fullDescription:
      'Our emergency response team provides immediate aid to communities affected by natural disasters, including food, shelter, and medical supplies.',
    goal: 150000,
    raised: 89200,
    dripRate: 25,
    category: 'Emergency',
    location: 'Global',
    imageUrl: '/images/relief.jpg',
  },
  {
    id: '6',
    title: 'Women Empowerment',
    description: 'Business training and micro-loans for women.',
    fullDescription:
      'This program provides businessskills training and micro-loans to women entrepreneurs in developing countries, helping them build sustainable businesses.',
    goal: 60000,
    raised: 35400,
    dripRate: 60,
    category: 'Economic',
    location: 'Bangladesh',
    imageUrl: '/images/women.jpg',
  },
];

export const dripCards: DripCard[] = [
  {
    id: 'd1',
    projectId: '1',
    recipientName: 'Village Water Committee',
    amount: 50,
    frequency: 'monthly',
    status: 'active',
  },
  {
    id: 'd2',
    projectId: '2',
    recipientName: 'Maria Santos Scholarship',
    amount: 100,
    frequency: 'monthly',
    status: 'active',
  },
  {
    id: 'd3',
    projectId: '3',
    recipientName: 'Mobile Clinic #4',
    amount: 75,
    frequency: 'monthly',
    status: 'active',
  },
];

export const mockUser: User = {
  id: 'u1',
  name: 'John Doe',
  email: 'john@example.com',
  role: 'Donor',
  location: 'San Francisco, CA',
  joinedDate: 'January 2024',
  contributions: [
    {
      id: 'c1',
      projectName: 'Clean Water Initiative',
      amount: 500,
      date: 'March 15, 2024',
      status: 'Completed',
    },
    {
      id: 'c2',
      projectName: 'Education Fund',
      amount: 1000,
      date: 'February 20, 2024',
      status: 'Completed',
    },
    {
      id: 'c3',
      projectName: 'Healthcare Access',
      amount: 250,
      date: 'January 10, 2024',
      status: 'Completed',
    },
  ],
  activity: [
    {
      id: 'a1',
      action: 'Started new drip',
      target: 'Clean Water Initiative',
      date: '2 days ago',
    },
    {
      id: 'a2',
      action: 'Contributed to',
      target: 'Education Fund',
      date: '1 week ago',
    },
    {
      id: 'a3',
      action: 'Created project',
      target: 'Community Garden',
      date: '2 weeks ago',
    },
  ],
};
