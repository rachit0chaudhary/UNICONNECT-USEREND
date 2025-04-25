import { Post } from './types/Post';

export const posts: Post[] = [
    {
      id: '1',
      user: {
        name: 'Neha Singh',
        profileImage: 'https://randomuser.me/api/portraits/women/44.jpg',
      },
      location: 'Chittorgarh Fort, Chittorgarh',
      timestamp: '18 Mar 2023',
      time: '9 AM',
      images: ['https://i.imgur.com/tChhPkk.jpg'],
      description:
        "Explore the grandeur of Chittorgarh - Where history meets heritage! From its majestic fort to the timeless tales of valor...",
      likes: 128,
    },
    {
      id: '2',
      user: {
        name: 'Neha Singh',
        profileImage: 'https://randomuser.me/api/portraits/women/44.jpg',
      },
      location: 'Hawa Mahal, Jaipur',
      timestamp: '18 Mar 2023',
      time: '9 AM',
      images: ['https://i.imgur.com/9tG9a8L.jpg'],
      description: '',
      likes: 97,
    },
  ];
