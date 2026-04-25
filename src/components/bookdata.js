import alchemistCover from '../assets/The-Alchemist.jpg';
import atomicHabitsCover from '../assets/Atomic Habits.jpg';
import deepWorkCover from '../assets/The-Deep-work.jpg';
import tuesdaysCover from '../assets/Tuesdays-with-Morrie.jpg';
import midnightLibraryCover from '../assets/The-midnight-library.jpg';

export const books = [
  {
    id: 1,
    title: "The Alchemist",
    author: "Paulo Coelho",
    description: "A beautiful story about Santiago, an Andalusian shepherd boy who yearns to travel in search of a worldly treasure.",
    imageUrl: alchemistCover
  },
  {
    id: 2,
    title: "Atomic Habits",
    author: "James Clear",
    description: "A transformative guide on how tiny changes can lead to remarkable results in your personal and professional life.",
    imageUrl: atomicHabitsCover
  },
  {
    id: 3,
    title: "Deep Work",
    author: "Cal Newport",
    description: "Focuses on the ability to concentrate without distraction on a cognitively demanding task.",
    imageUrl: deepWorkCover
  },
  {
    id: 4,
    title: "Tuesdays with Morrie",
    author: "Mitch Albom",
    description: "A powerful memoir about a man revisiting his beloved college professor who is dying of ALS. Their meetings on Tuesday mornings become a life-changing experience about love, family, and what really matters in life.",
    imageUrl: tuesdaysCover
  },
  {
    id: 5,
    title: "The Midnight Library",
    author: "Matt Haig",
    description: "A novel about a woman who finds herself in a library between life and death, where she can explore the infinite paths her life could have taken. A profound exploration of hope, regret, and second chances.",
    imageUrl: midnightLibraryCover
  }
];

export default books;