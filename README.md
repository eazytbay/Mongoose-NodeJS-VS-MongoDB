# Mongoose Checkpoint

This project demonstrates how to use **MongoDB** with **Mongoose** in a Node.js application to perform basic database operations.

## Project Objective

The goal of this project is to practice how to:

- Connect a Node.js application to MongoDB Atlas using Mongoose
- Create a Mongoose schema and model
- Save one record to the database
- Create many records at once
- Find documents using different query methods
- Update documents using both classic and modern approaches
- Delete one or many documents
- Chain query helpers to filter results

## Technologies Used

- Node.js
- MongoDB Atlas
- Mongoose
- dotenv

## Project Structure

```bash
.
├── myApp.js
├── package.json
├── package-lock.json
├── .env
├── .gitignore
└── README.md
Installation
Clone or download the project
Open the project folder in your terminal
Install dependencies
npm install
Environment Variables

Create a .env file in the root of the project and add your MongoDB Atlas connection string:

MONGO_URI="your_mongodb_atlas_connection_string_here"

Make sure:

there are no spaces around the =
the value is inside quotes
Database Connection

The application connects to MongoDB Atlas using Mongoose with the following syntax:

mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});
Person Schema

The project uses a Person model with the following fields:

name → String (required)
age → Number
favoriteFoods → Array of Strings
Features Implemented

The following operations are included in the project:

Create and save one person
Create many people
Find people by name
Find one person by favorite food
Find a person by ID
Find, edit, and save a person
Find one person and update age
Remove one person by ID
Remove many people by name
Chain query helpers to search, sort, limit, and select fields
File Description
myApp.js

This file contains:

MongoDB connection setup
Mongoose schema and model
All required CRUD functions for the checkpoint
Notes
The MongoDB connection string is stored securely in the .env file
The .env file is ignored using .gitignore to prevent exposing sensitive credentials
Comments were added throughout the code for clarity, as required by the checkpoint instructions
Author

Folarin Ezekiel