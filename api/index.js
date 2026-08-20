// Single serverless entry point for the Furniro backend.
//
// This is a normal Express app — the only difference from a "traditional"
// Express server is that it has NO app.listen(). Vercel imports the
// `export default app` below and calls it directly as a request handler
// for every request under /api/* (see the rewrite in vercel.json that
// forwards /api/(.*) to this file). Locally, `vercel dev` does the same
// thing, so the exact same code path runs in dev and in production.
import express from 'express';
import cors from 'cors';
import crypto from 'crypto';
import bcrypt from 'bcryptjs';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const app = express();
app.use(cors());
app.use(express.json());

// ---------------------------------------------------------------------
// JSON file storage (data/users.json)
// ---------------------------------------------------------------------
// IMPORTANT — read this before relying on this in a real production app:
//
// Vercel's serverless functions run on a READ-ONLY filesystem, except for
// the /tmp directory, and /tmp is NOT shared between invocations — a
// "cold start", a redeploy, or Vercel scaling to a new instance all give
// you a fresh, empty /tmp. In other words: on Vercel, signups can
// disappear between requests. There's no way to get durable writes to a
// plain JSON file on Vercel; that requires a real database (Postgres,
// Redis, etc.) or a hosted storage/blob service.
//
// Per this assignment's requirements (no MongoDB, keep JSON storage),
// this file still implements it exactly as asked, and keeps it *working*
// as follows:
//   - Locally (`vercel dev`, or plain `node`), it reads/writes the real
//     committed data/users.json file, so accounts persist across runs.
//   - On Vercel, it copies the committed data/users.json into /tmp the
//     first time a given serverless instance handles a request, then
//     reads/writes /tmp from there. Signups work and logins work for as
//     long as that instance stays warm; a new instance starts again from
//     the committed seed file.
const REPO_DATA_FILE = path.join(__dirname, '..', 'data', 'users.json');
const RUNTIME_DATA_FILE = process.env.VERCEL
  ? path.join('/tmp', 'furniro-users.json')
  : REPO_DATA_FILE;

const SALT_ROUNDS = 10;

function ensureDataFile() {
  if (!fs.existsSync(RUNTIME_DATA_FILE)) {
    fs.mkdirSync(path.dirname(RUNTIME_DATA_FILE), { recursive: true });
    const seed = fs.existsSync(REPO_DATA_FILE)
      ? fs.readFileSync(REPO_DATA_FILE, 'utf8')
      : '[]';
    fs.writeFileSync(RUNTIME_DATA_FILE, seed);
  }
}

function readUsers() {
  ensureDataFile();
  try {
    return JSON.parse(fs.readFileSync(RUNTIME_DATA_FILE, 'utf8'));
  } catch {
    return [];
  }
}

function writeUsers(users) {
  ensureDataFile();
  fs.writeFileSync(RUNTIME_DATA_FILE, JSON.stringify(users, null, 2));
}

// Never send the password hash back to the client.
function toPublicUser(user) {
  const { password, ...publicUser } = user;
  return publicUser;
}

// ---------------------------------------------------------------------
// Routes
// ---------------------------------------------------------------------
app.post('/api/auth/signup', async (req, res) => {
  try {
    const { email, password, name } = req.body || {};

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Email and password are required',
      });
    }

    const users = readUsers();
    const exists = users.find(
      (u) => u.email.toLowerCase() === String(email).toLowerCase()
    );

    if (exists) {
      return res.status(409).json({
        success: false,
        message: 'User already exists',
      });
    }

    const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);
    const newUser = {
      id: crypto.randomUUID(),
      name: name || email.split('@')[0],
      email,
      password: hashedPassword,
    };

    users.push(newUser);
    writeUsers(users);

    return res.status(201).json({
      success: true,
      message: 'User created successfully',
      user: toPublicUser(newUser),
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Something went wrong while creating the user',
    });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body || {};

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Email and password are required',
      });
    }

    const users = readUsers();
    const user = users.find(
      (u) => u.email.toLowerCase() === String(email).toLowerCase()
    );

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password',
      });
    }

    const passwordMatches = await bcrypt.compare(password, user.password);

    if (!passwordMatches) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Login successful',
      user: toPublicUser(user),
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Something went wrong while logging in',
    });
  }
});

// Vercel calls this exported app directly as the request handler — do
// NOT add app.listen() here for production. (A local-only listener is
// unnecessary too: `vercel dev` invokes this the same way Vercel does.)
export default app;
