import { Router } from 'express';
import { Profile } from '../models/Profile.js';
import { requireAuth } from '../utils/requireAuth.js';

const router = Router();

router.get('/', async (req, res) => {
  const doc = await Profile.findOne();
  if (!doc) return res.status(404).json({ error: 'Profile not found' });
  res.json(doc);
});

router.patch('/summary', requireAuth, async (req, res) => {
  const { summary } = req.body;
  const doc = await Profile.findOne();
  if (!doc) return res.status(404).json({ error: 'Profile not found' });
  if (typeof summary !== 'string') return res.status(400).json({ error: 'summary must be a string' });
  doc.summary = summary;
  await doc.save();
  res.json(doc);
});

router.patch('/technical-skills', requireAuth, async (req, res) => {
  const doc = await Profile.findOne();
  if (!doc) return res.status(404).json({ error: 'Profile not found' });
  const { languagesFrameworks, databases, tools, other } = req.body || {};
  if (languagesFrameworks) doc.technicalSkills.languagesFrameworks = languagesFrameworks;
  if (databases) doc.technicalSkills.databases = databases;
  if (tools) doc.technicalSkills.tools = tools;
  if (other) doc.technicalSkills.other = other;
  await doc.save();
  res.json(doc);
});

router.patch('/projects/:idx', requireAuth, async (req, res) => {
  const idx = Number(req.params.idx);
  const doc = await Profile.findOne();
  if (!doc) return res.status(404).json({ error: 'Profile not found' });
  const proj = doc.projects[idx];
  if (!proj) return res.status(404).json({ error: 'Project not found' });
  Object.assign(proj, req.body);
  await doc.save();
  res.json(doc);
});

router.post('/projects', requireAuth, async (req, res) => {
  const doc = await Profile.findOne();
  if (!doc) return res.status(404).json({ error: 'Profile not found' });
  doc.projects.push(req.body);
  await doc.save();
  res.status(201).json(doc);
});

router.delete('/projects/:idx', requireAuth, async (req, res) => {
  const idx = Number(req.params.idx);
  const doc = await Profile.findOne();
  if (!doc) return res.status(404).json({ error: 'Profile not found' });
  if (idx < 0 || idx >= doc.projects.length) return res.status(404).json({ error: 'Project not found' });
  doc.projects.splice(idx, 1);
  await doc.save();
  res.json(doc);
});

router.patch('/experience/:idx', requireAuth, async (req, res) => {
  const idx = Number(req.params.idx);
  const doc = await Profile.findOne();
  if (!doc) return res.status(404).json({ error: 'Profile not found' });
  const item = doc.experience[idx];
  if (!item) return res.status(404).json({ error: 'Experience item not found' });
  Object.assign(item, req.body);
  await doc.save();
  res.json(doc);
});

router.patch('/education/:idx', requireAuth, async (req, res) => {
  const idx = Number(req.params.idx);
  const doc = await Profile.findOne();
  if (!doc) return res.status(404).json({ error: 'Profile not found' });
  const item = doc.education[idx];
  if (!item) return res.status(404).json({ error: 'Education item not found' });
  Object.assign(item, req.body);
  await doc.save();
  res.json(doc);
});

router.patch('/additional-info', requireAuth, async (req, res) => {
  const doc = await Profile.findOne();
  if (!doc) return res.status(404).json({ error: 'Profile not found' });
  const { list } = req.body || {};
  if (Array.isArray(list)) doc.additionalInfo = list;
  await doc.save();
  res.json(doc);
});

export default router;
