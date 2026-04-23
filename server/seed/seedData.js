require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const Player = require('../models/Player');

const players = [
  {
    name: 'Virat Kohli',
    sport: 'Cricket',
    matches: 500,
    recentForm: 91,
    fitness: 88,
    experience: 95,
    consistency: 90,
    stats: { goals: 0, assists: 0, strikeRate: 137.5, average: 57.2 },
    activity: ['Century in ODI', 'Match-winning chase']
  },
  {
    name: 'MS Dhoni',
    sport: 'Cricket',
    matches: 538,
    recentForm: 82,
    fitness: 80,
    experience: 98,
    consistency: 88,
    stats: { goals: 0, assists: 0, strikeRate: 128.2, average: 50.1 },
    activity: ['Finisher role impact', 'Captaincy mentoring']
  },
  {
    name: 'Cristiano Ronaldo',
    sport: 'Football',
    matches: 1200,
    recentForm: 89,
    fitness: 90,
    experience: 99,
    consistency: 87,
    stats: { goals: 850, assists: 260, strikeRate: 0, average: 0 },
    activity: ['Brace in league match', 'Training intensity high']
  },
  {
    name: 'Lionel Messi',
    sport: 'Football',
    matches: 1100,
    recentForm: 92,
    fitness: 87,
    experience: 98,
    consistency: 91,
    stats: { goals: 820, assists: 360, strikeRate: 0, average: 0 },
    activity: ['Playmaker masterclass', 'Key pass metrics rising']
  }
];

const seed = async () => {
  await connectDB();
  await Player.deleteMany();
  await Player.insertMany(players);
  console.log('Seeded sample players');
  await mongoose.connection.close();
};

seed();
