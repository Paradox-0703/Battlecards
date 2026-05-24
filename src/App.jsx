import React from 'react'
import Card from './component/Card'

const App = () => {
  const img1 = "https://i1-c.pinimg.com/1200x/8a/53/26/8a5326a0e8343eb6e861e41033225c66.jpg"
  const shadows = [
    {
      image: "https://i.pinimg.com/736x/fa/99/e8/fa99e844cf348d1d24d07f36459b7417.jpg",
      name: "Igris",
      rank: "Marshal Grade",
      title: "Blood-Red Commander",
      classTag: "Knight",
      cardNumber: "001",
      stats: { str: 95, agi: 82, int: 70 },
      manaInfinite: true,
    },

    {
      image: "https://i.pinimg.com/1200x/2f/4e/06/2f4e0611508ab13c28f08d4660bee84b.jpg",
      name: "Beru",
      rank: "Marshal Grade",
      title: "Ant King",
      classTag: "Beast",
      cardNumber: "002",
      stats: { str: 98, agi: 96, int: 75 },
      manaInfinite: true,
    },

    {
      image: "https://i.pinimg.com/736x/de/0b/be/de0bbe67a5910156affaa9dbc6da4af5.jpg",
      name: "Bellion",
      rank: "Grand Marshal",
      title: "Right Hand of Ashborn",
      classTag: "Warrior",
      cardNumber: "003",
      stats: { str: 100, agi: 90, int: 88 },
      manaInfinite: true,
    },

    {
      image: "https://i.pinimg.com/1200x/2c/8a/07/2c8a07a60529b296b97bfc5c913677f9.jpg",
      name: "Tusk",
      rank: "General Grade",
      title: "High Orc Shaman",
      classTag: "Mage",
      cardNumber: "004",
      stats: { str: 65, agi: 50, int: 99 },
      manaInfinite: true,
    },

    {
      image: "https://i.pinimg.com/736x/5f/2a/00/5f2a00ef2968cade0f7e500134a498d0.jpg",
      name: "Iron",
      rank: "Elite Knight",
      title: "Tank of the Shadow Army",
      classTag: "Tank",
      cardNumber: "005",
      stats: { str: 88, agi: 45, int: 40 },
      manaInfinite: false,
    },

    {
      image: "https://i.pinimg.com/736x/11/ef/98/11ef98bca53cb763ec96d915840922b8.jpg",
      name: "Tank",
      rank: "Elite Knight",
      title: "Fanged Beast",
      classTag: "Beast",
      cardNumber: "006",
      stats: { str: 90, agi: 68, int: 30 },
      manaInfinite: false,
    },

    {
      image: "https://i.pinimg.com/736x/14/ba/06/14ba06acb99aa46b5dbe876c21efd593.jpg",
      name: "Jima",
      rank: "General Grade",
      title: "Serpent Guardian",
      classTag: "Beast",
      cardNumber: "007",
      stats: { str: 86, agi: 72, int: 60 },
      manaInfinite: true,
    },

    {
      image: "https://i.pinimg.com/736x/75/74/6f/75746faacfb206b1338f6fced84203fc.jpg",
      name: "Kaisel",
      rank: "Knight Grade",
      title: "Shadow Wyvern",
      classTag: "Dragon",
      cardNumber: "008",
      stats: { str: 80, agi: 94, int: 55 },
      manaInfinite: false,
    },

    {
      image: "https://i.pinimg.com/736x/63/ab/aa/63abaa9d3e4bbcbe517ca09cccd9f9ab.jpg",
      name: "Greed",
      rank: "General Grade",
      title: "Shadow Assassin",
      classTag: "Assassin",
      cardNumber: "009",
      stats: { str: 91, agi: 97, int: 73 },
      manaInfinite: true,
    },

    {
      image: "https://i.pinimg.com/736x/8f/32/cf/8f32cfb04a5ff429461574fabdfd65ea.jpg",
      name: "Kamish",
      rank: "Legendary",
      title: "Dragon of Destruction",
      classTag: "Dragon",
      cardNumber: "010",
      stats: { str: 100, agi: 88, int: 85 },
      manaInfinite: true,
    },
  ];
  return (<>
    <div id="parent">
      {shadows.map((army) => (
        <Card image={army.image} name={army.name} rank={army.rank} title={army.title}
        classTag={army.classTag} cardNumber={army.cardNumber} stats={army.stats}
        manaInfinite={army.manaInfinite}/>
      ))}
    </div>
  </>)
}

export default App