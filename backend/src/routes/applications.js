const router = require('express').Router();
const Application = require('../models/Application');
const { protect } = require('../middleware/auth');

// Apply for a job
router.post('/', protect, async (req, res) => {
  try {
    const { job, coverLetter } = req.body;
    const existing = await Application.findOne({ job, applicant: req.user._id });
    if (existing) return res.status(400).json({ message: 'Already applied for this job' });
    const app = await Application.create({ job, applicant: req.user._id, coverLetter });
    res.status(201).json(app);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get my applications
router.get('/mine', protect, async (req, res) => {
  try {
    const apps = await Application.find({ applicant: req.user._id }).populate('job');
    res.json(apps);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get applications for a job (employer)
router.get('/job/:jobId', protect, async (req, res) => {
  try {
    const apps = await Application.find({ job: req.params.jobId }).populate('applicant', 'name email');
    res.json(apps);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Update application status
router.patch('/:id/status', protect, async (req, res) => {
  try {
    const app = await Application.findByIdAndUpdate(
      req.params.id, { status: req.body.status }, { new: true }
    );
    res.json(app);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
