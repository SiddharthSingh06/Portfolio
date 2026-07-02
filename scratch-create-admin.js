const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');

// Parse .env manually
const envPath = path.join(__dirname, '.env');
if (fs.existsSync(envPath)) {
  const envConfig = fs.readFileSync(envPath, 'utf-8');
  envConfig.split('\n').forEach(line => {
    const match = line.match(/^\s*([\w.-]+)\s*=\s*(.*)?\s*$/);
    if (match) {
      const key = match[1];
      let value = match[2] || '';
      if (value.startsWith('"') && value.endsWith('"')) {
        value = value.slice(1, -1);
      }
      process.env[key] = value;
    }
  });
}

const DB_URI = process.env.DB_URI;

if (!DB_URI) {
  console.error("❌ DB_URI not found in .env file!");
  process.exit(1);
}

// User schema definition matching mongoose
const userSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
});

userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

const User = mongoose.models.User || mongoose.model('User', userSchema);

async function run() {
  try {
    console.log("Connecting to MongoDB...");
    await mongoose.connect(DB_URI, {
      dbName: process.env.DB_NAME || "nevo"
    });
    console.log("Connected successfully!");

    const users = await User.find({});
    if (users.length === 0) {
      console.log("No users found in database.");
    } else {
      console.log("Existing users in database:");
      users.forEach(u => {
        console.log(`- Name: ${u.name}, Email: ${u.email}`);
      });
    }

    // Read command line arguments to see if we should create a user
    const args = process.argv.slice(2);
    if (args.length >= 3) {
      const [name, email, password] = args;
      console.log(`Creating/updating user: Name=${name}, Email=${email}...`);
      
      // Delete existing if same email or name to prevent unique constraint failures
      await User.deleteOne({ $or: [{ name }, { email }] });
      
      const newUser = new User({ name, email, password });
      await newUser.save();
      console.log("✅ User created successfully!");
    } else {
      console.log("\nTo create/overwrite an admin user, run:");
      console.log("node scratch-create-admin.js <name> <email> <password>");
    }

  } catch (error) {
    console.error("Error:", error);
  } finally {
    await mongoose.disconnect();
    console.log("Disconnected from MongoDB.");
  }
}

run();
