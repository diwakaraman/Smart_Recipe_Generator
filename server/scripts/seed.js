/* eslint-disable no-console */
require('dotenv').config();
const mongoose = require('mongoose');
const { connectDB } = require('../src/config/db');
const Recipe = require('../src/models/Recipe');
const recipes = require('../src/data/recipes');

const seed = async () => {
  try {
    await connectDB();
    await Recipe.deleteMany();
    await Recipe.insertMany(recipes);
    console.log(`Seeded ${recipes.length} recipes ✅`);
  } catch (error) {
    console.error('Seed failed', error);
  } finally {
    await mongoose.connection.close();
    process.exit(0);
  }
};

seed();

