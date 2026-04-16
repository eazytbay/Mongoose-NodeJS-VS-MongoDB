// Load environment variables from the .env file
require('dotenv').config();

// Import mongoose
const mongoose = require('mongoose');

// Connect to MongoDB Atlas
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

// Optional: check connection
const db = mongoose.connection;
db.on('error', console.error.bind(console, 'MongoDB connection error:'));

// Create the Person schema
const personSchema = new mongoose.Schema({
  // name is required
  name: {
    type: String,
    required: true,
  },

  // age is a number
  age: Number,

  // favoriteFoods is an array of strings
  // default [] avoids undefined issues
  favoriteFoods: {
    type: [String],
    default: [],
  },
});

// Create the Person model from the schema
const Person = mongoose.model('Person', personSchema);

/*
  1. Create and Save a Record of a Model
*/
const createAndSavePerson = function (done) {
  // Create a new document instance using the Person constructor
  const person = new Person({
    name: 'John Doe',
    age: 25,
    favoriteFoods: ['rice', 'beans'],
  });

  // Save the person to the database
  person.save(function (err, data) {
    if (err) return done(err);
    done(null, data);
  });
};

/*
  2. Create Many Records with model.create()
*/
const createManyPeople = function (arrayOfPeople, done) {
  // arrayOfPeople should be an array of objects
  Person.create(arrayOfPeople, function (err, data) {
    if (err) return done(err);
    done(null, data);
  });
};

/*
  3. Use model.find() to Search Your Database
*/
const findPeopleByName = function (personName, done) {
  // Find all people with the given name
  Person.find({ name: personName }, function (err, data) {
    if (err) return done(err);
    done(null, data);
  });
};

/*
  4. Use model.findOne() to Return a Single Matching Document
*/
const findOneByFood = function (food, done) {
  // Find one person whose favoriteFoods contains the given food
  Person.findOne({ favoriteFoods: food }, function (err, data) {
    if (err) return done(err);
    done(null, data);
  });
};

/*
  5. Use model.findById() to Search Your Database By _id
*/
const findPersonById = function (personId, done) {
  // Find one person by their _id
  Person.findById(personId, function (err, data) {
    if (err) return done(err);
    done(null, data);
  });
};

/*
  6. Perform Classic Updates by Running Find, Edit, then Save
*/
const findEditThenSave = function (personId, done) {
  const foodToAdd = 'hamburger';

  // First find the person by id
  Person.findById(personId, function (err, person) {
    if (err) return done(err);

    // Add hamburger to favoriteFoods
    person.favoriteFoods.push(foodToAdd);

    // Save the updated document
    person.save(function (err, updatedPerson) {
      if (err) return done(err);
      done(null, updatedPerson);
    });
  });
};

/*
  7. Perform New Updates on a Document Using model.findOneAndUpdate()
*/
const findAndUpdate = function (personName, done) {
  const ageToSet = 20;

  // Find one person by name and update age to 20
  // { new: true } returns the updated document
  Person.findOneAndUpdate(
    { name: personName },
    { age: ageToSet },
    { new: true },
    function (err, updatedDoc) {
      if (err) return done(err);
      done(null, updatedDoc);
    }
  );
};

/*
  8. Delete One Document Using model.findByIdAndRemove()
*/
const removeById = function (personId, done) {
  // Remove one person by _id
  Person.findByIdAndRemove(personId, function (err, removedDoc) {
    if (err) return done(err);
    done(null, removedDoc);
  });
};

/*
  9. Delete Many Documents with model.remove()
*/
const removeManyPeople = function (done) {
  const nameToRemove = 'Mary';

  // Remove every person whose name is Mary
  Person.remove({ name: nameToRemove }, function (err, result) {
    if (err) return done(err);
    done(null, result);
  });
};

/*
  10. Chain Search Query Helpers to Narrow Search Results
*/
const queryChain = function (done) {
  const foodToSearch = 'burrito';

  // Find people who like burrito
  // Sort by name
  // Limit to 2 results
  // Hide age field
  Person.find({ favoriteFoods: foodToSearch })
    .sort({ name: 1 })
    .limit(2)
    .select('-age')
    .exec(function (err, data) {
      if (err) return done(err);
      done(null, data);
    });
};

// Export your model and functions if your project requires exports
module.exports = {
  Person,
  createAndSavePerson,
  createManyPeople,
  findPeopleByName,
  findOneByFood,
  findPersonById,
  findEditThenSave,
  findAndUpdate,
  removeById,
  removeManyPeople,
  queryChain,
};