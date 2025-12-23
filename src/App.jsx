import React from 'react'
import Card from './components/Card'

const App = () => {

const profiles = [
  {
    id: 1,
    name: "Noah Thompson",
    bio: "Product designer",
    likes: "72.9k",
    posts: 628,
    views: "342.9k",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300&h=300&fit=crop",
  },
  {
    id: 2,
    name: "Emma Wilson",
    bio: "UI designer crafting clean experiences",
    likes: "64.1k",
    posts: 512,
    views: "290.4k",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=300&fit=crop",
  },
  {
    id: 3,
    name: "Liam Carter",
    bio: "UX researcher & interaction designer",
    likes: "81.3k",
    posts: 734,
    views: "410.2k",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=300&fit=crop",
  },
  {
    id: 4,
    name: "Olivia Brown",
    bio: "Design systems & branding specialist",
    likes: "56.7k",
    posts: 412,
    views: "260.9k",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&h=300&fit=crop",
  },
  {
    id: 5,
    name: "Ethan Miller",
    bio: "Creative director & product thinker",
    likes: "92.4k",
    posts: 820,
    views: "520.8k",
    image: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=300&h=300&fit=crop",
  },
  {
    id: 6,
    name: "Sophia Lee",
    bio: "Visual designer & illustrator",
    likes: "48.2k",
    posts: 365,
    views: "210.3k",
    image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=300&h=300&fit=crop",
  },
  {
    id: 7,
    name: "James Anderson",
    bio: "Frontend-focused product designer",
    likes: "69.8k",
    posts: 590,
    views: "330.7k",
    image: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=300&h=300&fit=crop",
  },
  {
    id: 8,
    name: "Isabella Moore",
    bio: "Minimal UI & typography lover",
    likes: "58.6k",
    posts: 445,
    views: "275.1k",
    image: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=300&h=300&fit=crop",
  },
  {
    id: 9,
    name: "William Scott",
    bio: "Designing scalable digital products",
    likes: "77.9k",
    posts: 688,
    views: "398.6k",
    image: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=300&h=300&fit=crop",
  },
  {
    id: 10,
    name: "Ava Martinez",
    bio: "Human-centered design advocate",
    likes: "61.4k",
    posts: 502,
    views: "289.2k",
    image: "https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?w=300&h=300&fit=crop",
  },
];


  return (
    <div className='flex flex-wrap' >
      {profiles.map((elem) => {
        return <Card user={elem} />
      })}
    </div>
  )
}

export default App
