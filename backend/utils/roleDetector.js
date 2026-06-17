/**
 * Role Detection Utility
 * 
 * Detects whether an email belongs to a student or staff member
 * based on the email prefix format.
 * 
 * Student email pattern: <name><2-digit year><td><4-digit unique number>@svcet.ac.in
 * Examples: jeevaraajan23td0684@svcet.ac.in, ramesh25td1234@svcet.ac.in
 * 
 * Staff email pattern: <name>@svcet.ac.in (no roll number)
 * Examples: john@svcet.ac.in, professor.kumar@svcet.ac.in
 */

// Regex: looks for 2 digits (year) + "td" + 4 digits (unique number) ANYWHERE in the local part
const STUDENT_ROLL_PATTERN = /\d{2}td\d{4}/i;

/**
 * Detect user role from email address.
 * @param {string} email - Full email address (e.g., jeevaraajan23td0684@svcet.ac.in)
 * @returns {'student' | 'staff'} - Detected role
 */
function detectRole(email) {
  if (!email || typeof email !== 'string') {
    return 'staff'; // Default fallback
  }

  // Extract the local part (before @)
  const localPart = email.split('@')[0];

  // If the local part contains a roll number pattern → student
  if (STUDENT_ROLL_PATTERN.test(localPart)) {
    return 'student';
  }

  return 'staff';
}

/**
 * Check if an email matches the student roll number pattern.
 * @param {string} email - Full email address
 * @returns {boolean}
 */
function isStudentEmail(email) {
  return detectRole(email) === 'student';
}

module.exports = { detectRole, isStudentEmail, STUDENT_ROLL_PATTERN };
