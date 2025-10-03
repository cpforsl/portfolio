import mongoose from 'mongoose';

const ProjectSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  tech: [String],
  highlights: [String],
  links: [{ label: String, url: String }]
});

const ExperienceSchema = new mongoose.Schema({
  role: String,
  company: String,
  location: String,
  period: String,
  bullets: [String]
});

const EducationSchema = new mongoose.Schema({
  title: String,
  org: String,
  year: String
});

const ProfileSchema = new mongoose.Schema({
  name: String,
  preferredName: String,
  location: String,
  phone: String,
  email: String,
  github: String,
  summary: String,
  technicalSkills: {
    languagesFrameworks: [String],
    databases: [String],
    tools: [String],
    other: [String]
  },
  projects: [ProjectSchema],
  education: [EducationSchema],
  experience: [ExperienceSchema],
  additionalInfo: [String]
});

export const Profile = mongoose.model('Profile', ProfileSchema);
