const express = require('express');
const router = express.Router();
const { body, validationResult, query } = require('express-validator');
const Issue = require('../models/Issue');
const { protect } = require('../middleware/auth');

// @route   GET /api/issues
// @desc    Get all issues with filters
// @access  Public (Admin can see all, users see public status)
router.get('/', [
  query('status').optional().isIn(['pending', 'in_progress', 'resolved', 'rejected']),
  query('category').optional(),
  query('locality').optional(),
  query('priority').optional().isIn(['low', 'medium', 'high', 'urgent']),
  query('page').optional().isInt({ min: 1 }),
  query('limit').optional().isInt({ min: 1, max: 100 })
], async (req, res) => {
  try {
    const { status, category, locality, priority, search, page = 1, limit = 10 } = req.query;
    const query = {};

    if (status) query.status = status;
    if (category) query.category = category;
    if (priority) query.priority = priority;
    if (locality) query['location.locality'] = locality;
    if (search) {
      query.$text = { $search: search };
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const issues = await Issue.find(query)
      .populate('reporter', 'name email phone')
      .populate('assignedTo', 'name email')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Issue.countDocuments(query);

    res.json({
      success: true,
      count: issues.length,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / parseInt(limit)),
      data: issues
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
});

// @route   GET /api/issues/:id
// @desc    Get single issue by ID
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const issue = await Issue.findById(req.params.id)
      .populate('reporter', 'name email phone')
      .populate('assignedTo', 'name email');

    if (!issue) {
      return res.status(404).json({
        success: false,
        message: 'Issue not found'
      });
    }

    res.json({
      success: true,
      data: issue
    });
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(404).json({
        success: false,
        message: 'Issue not found'
      });
    }
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
});

// @route   POST /api/issues
// @desc    Create a new issue (Citizens can report issues)
// @access  Private
router.post('/', protect, [
  body('title').trim().notEmpty().withMessage('Title is required'),
  body('description').trim().notEmpty().withMessage('Description is required'),
  body('category').isIn([
    'potholes',
    'streetlights',
    'waste',
    'water',
    'sewage',
    'roads',
    'parks',
    'graffiti',
    'traffic',
    'safety',
    'other'
  ]).withMessage('Please provide a valid category'),
  body('location.address').trim().notEmpty().withMessage('Address is required'),
  body('location.latitude').isFloat().withMessage('Valid latitude is required'),
  body('location.longitude').isFloat().withMessage('Valid longitude is required'),
  body('priority').optional().isIn(['low', 'medium', 'high', 'urgent'])
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array()
      });
    }

    const issueData = {
      ...req.body,
      reporter: req.user._id,
      status: 'pending'
    };

    const issue = await Issue.create(issueData);
    await issue.populate('reporter', 'name email phone');

    res.status(201).json({
      success: true,
      message: 'Issue reported successfully',
      data: issue
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
});

// @route   PUT /api/issues/:id
// @desc    Update an issue (Admin can update status, assign, add notes)
// @access  Private (Admin or Reporter)
router.put('/:id', protect, async (req, res) => {
  try {
    let issue = await Issue.findById(req.params.id);

    if (!issue) {
      return res.status(404).json({
        success: false,
        message: 'Issue not found'
      });
    }

    // Check if user is the reporter or admin
    const isReporter = issue.reporter.toString() === req.user._id.toString();
    const isAdmin = req.user.role === 'admin';

    if (!isReporter && !isAdmin) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this issue'
      });
    }

    // If reporter, only allow updating title, description, images
    if (isReporter && !isAdmin) {
      const allowedUpdates = ['title', 'description', 'images'];
      const updates = {};
      allowedUpdates.forEach(field => {
        if (req.body[field] !== undefined) {
          updates[field] = req.body[field];
        }
      });
      
      // If trying to update status/priority/adminNotes, reject
      if (req.body.status || req.body.priority || req.body.adminNotes || req.body.assignedTo) {
        return res.status(403).json({
          success: false,
          message: 'You can only update title, description, and images'
        });
      }

      issue = await Issue.findByIdAndUpdate(
        req.params.id,
        updates,
        { new: true, runValidators: true }
      ).populate('reporter', 'name email phone');
    } else {
      // Admin can update everything
      if (req.body.status === 'resolved') {
        req.body.resolvedAt = new Date();
      }
      
      issue = await Issue.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true, runValidators: true }
      ).populate([
        { path: 'reporter', select: 'name email phone' },
        { path: 'assignedTo', select: 'name email' }
      ]);
    }

    res.json({
      success: true,
      message: 'Issue updated successfully',
      data: issue
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
});

// @route   DELETE /api/issues/:id
// @desc    Delete an issue (Admin only or Reporter)
// @access  Private
router.delete('/:id', protect, async (req, res) => {
  try {
    const issue = await Issue.findById(req.params.id);

    if (!issue) {
      return res.status(404).json({
        success: false,
        message: 'Issue not found'
      });
    }

    // Check if user is the reporter or admin
    const isReporter = issue.reporter.toString() === req.user._id.toString();
    const isAdmin = req.user.role === 'admin';

    if (!isReporter && !isAdmin) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this issue'
      });
    }

    await issue.deleteOne();

    res.json({
      success: true,
      message: 'Issue deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
});

// @route   GET /api/issues/user/:userId
// @desc    Get issues reported by a user
// @access  Public
router.get('/user/:userId', async (req, res) => {
  try {
    const issues = await Issue.find({ reporter: req.params.userId })
      .populate('reporter', 'name email phone')
      .populate('assignedTo', 'name email')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: issues.length,
      data: issues
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
});

// @route   POST /api/issues/:id/upvote
// @desc    Upvote an issue
// @access  Private
router.post('/:id/upvote', protect, async (req, res) => {
  try {
    const issue = await Issue.findById(req.params.id);

    if (!issue) {
      return res.status(404).json({
        success: false,
        message: 'Issue not found'
      });
    }

    const userId = req.user._id.toString();
    const isUpvoted = issue.upvotedBy.some(id => id.toString() === userId);

    if (isUpvoted) {
      // Remove upvote
      issue.upvotedBy = issue.upvotedBy.filter(id => id.toString() !== userId);
      issue.upvotes = Math.max(0, issue.upvotes - 1);
    } else {
      // Add upvote
      issue.upvotedBy.push(userId);
      issue.upvotes += 1;
    }

    await issue.save();

    res.json({
      success: true,
      message: isUpvoted ? 'Upvote removed' : 'Issue upvoted',
      data: {
        upvotes: issue.upvotes,
        isUpvoted: !isUpvoted
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
});

module.exports = router;

