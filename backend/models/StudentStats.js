const mongoose = require('mongoose');

const StudentStatsSchema = new mongoose.Schema({
  student: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  class: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Class',
    required: true
  },
  totalClasses: {
    type: Number,
    default: 0
  },
  attendedClasses: {
    type: Number,
    default: 0
  }
});

// One stats record per student per class
StudentStatsSchema.index({ student: 1, class: 1 }, { unique: true });

module.exports = mongoose.model('StudentStats', StudentStatsSchema);
