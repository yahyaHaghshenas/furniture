const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { OAuth2Client } = require('google-auth-library');
const { ObjectId } = require('mongodb');
const { getDb } = require('../db');

const googleClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

const toSafeUser = (doc) => ({
  _id: doc._id,
  name: doc.name,
  email: doc.email,
  role: doc.role,
  phone: doc.phone,
  address: doc.address,
  createdAt: doc.createdAt,
});

const signToken = (user) =>
  jwt.sign({ id: user._id, email: user.email, role: user.role }, process.env.JWT_SECRET, { expiresIn: '7d' });

// Register a new user
const register = async (req, res) => {
  try {
    const { name, email, password, phone, address } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ error: 'name, email, and password are required' });
    }

    const db = getDb();
    const normalizedEmail = email.toLowerCase();

    const existing = await db.collection('users').findOne({ email: normalizedEmail });
    if (existing) {
      return res.status(409).json({ error: 'Email already registered' });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const user = {
      name,
      email: normalizedEmail,
      password: passwordHash,
      role: 'customer',
      phone: phone || undefined,
      address: address || undefined,
      createdAt: new Date(),
    };

    const result = await db.collection('users').insertOne(user);
    const safeUser = toSafeUser({ _id: result.insertedId, ...user });
    res.status(201).json({ token: signToken(safeUser), user: safeUser });
  } catch (error) {
    console.error('Error registering user:', error);
    res.status(500).json({ error: 'An error occurred' });
  }
};

// Log in an existing user
const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: 'email and password are required' });
    }

    const db = getDb();
    const user = await db.collection('users').findOne({ email: email.toLowerCase() });
    if (!user) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    if (!user.password) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    const passwordMatches = await bcrypt.compare(password, user.password);
    if (!passwordMatches) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    const safeUser = toSafeUser(user);
    res.json({ token: signToken(safeUser), user: safeUser });
  } catch (error) {
    console.error('Error logging in:', error);
    res.status(500).json({ error: 'An error occurred' });
  }
};

// Log in (or register) via a Google ID token
const googleLogin = async (req, res) => {
  try {
    const { credential } = req.body;
    if (!credential) {
      return res.status(400).json({ error: 'credential is required' });
    }

    const ticket = await googleClient.verifyIdToken({
      idToken: credential,
      audience: process.env.GOOGLE_CLIENT_ID,
    });
    const payload = ticket.getPayload();

    if (!payload || !payload.email_verified) {
      return res.status(401).json({ error: 'Google account email is not verified' });
    }

    const db = getDb();
    const normalizedEmail = payload.email.toLowerCase();

    let user = await db.collection('users').findOne({ email: normalizedEmail });
    if (!user) {
      const newUser = {
        name: payload.name || normalizedEmail,
        email: normalizedEmail,
        password: null,
        role: 'customer',
        createdAt: new Date(),
      };
      const result = await db.collection('users').insertOne(newUser);
      user = { _id: result.insertedId, ...newUser };
    }

    const safeUser = toSafeUser(user);
    res.json({ token: signToken(safeUser), user: safeUser });
  } catch (error) {
    console.error('Error with Google login:', error);
    res.status(401).json({ error: 'Google sign-in failed' });
  }
};

// Get the logged-in user's profile
const getMe = async (req, res) => {
  try {
    const db = getDb();
    const user = await db.collection('users').findOne({ _id: new ObjectId(req.user.id) });
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json({ user: toSafeUser(user) });
  } catch (error) {
    console.error('Error fetching profile:', error);
    res.status(500).json({ error: 'An error occurred' });
  }
};

// Update the logged-in user's profile, and optionally their password
const updateMe = async (req, res) => {
  try {
    const { name, phone, address, currentPassword, newPassword } = req.body;
    const db = getDb();
    const user = await db.collection('users').findOne({ _id: new ObjectId(req.user.id) });
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    const update = {};
    if (name !== undefined) update.name = name;
    if (phone !== undefined) update.phone = phone;
    if (address !== undefined) update.address = address;

    if (newPassword) {
      if (!user.password) {
        return res.status(400).json({ error: 'This account signed up with Google and has no password to change' });
      }
      if (!currentPassword) {
        return res.status(400).json({ error: 'Current password is required to set a new password' });
      }
      const passwordMatches = await bcrypt.compare(currentPassword, user.password);
      if (!passwordMatches) {
        return res.status(401).json({ error: 'Current password is incorrect' });
      }
      update.password = await bcrypt.hash(newPassword, 10);
    }

    if (Object.keys(update).length > 0) {
      await db.collection('users').updateOne({ _id: user._id }, { $set: update });
    }

    res.json({ user: toSafeUser({ ...user, ...update }) });
  } catch (error) {
    console.error('Error updating profile:', error);
    res.status(500).json({ error: 'An error occurred' });
  }
};

module.exports = {
  register,
  login,
  googleLogin,
  getMe,
  updateMe,
};
