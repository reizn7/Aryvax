const express = require('express');
const router = express.Router();
const Session = require('../models/Session');
const verifyJWT = require('../middleware/verifyJWT');

router.get('/sessions', async (req, res) => {
  try {
    const sessions = await Session.find({ status: 'published' });
    res.json(sessions);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.use(verifyJWT);

router.get('/my-sessions', async (req, res) => {
  try {
    const sessions = await Session.find({ user_id: req.user.id });
    res.json(sessions);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/my-sessions/:id', async (req, res) => {
  try {
    const session = await Session.findOne({ _id: req.params.id, user_id: req.user.id });
    if (!session) return res.status(404).json({ message: 'Session not found' });
    res.json(session);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post('/my-sessions/save-draft', async (req, res) => {
  try {
    const { id, title, tags, json_file_url } = req.body;
    const update = {
      title,
      tags,
      json_file_url,
      status: 'draft',
      user_id: req.user.id,
      updated_at: new Date(),
    };

    const session = id
      ? await Session.findOneAndUpdate({ _id: id, user_id: req.user.id }, update, { new: true })
      : await new Session({ ...update, created_at: new Date() }).save();

    res.json(session);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post('/my-sessions/publish', async (req, res) => {
  try {
    const { id } = req.body;
    const session = await Session.findOneAndUpdate(
      { _id: id, user_id: req.user.id },
      { status: 'published', updated_at: new Date() },
      { new: true }
    );
    res.json(session);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
