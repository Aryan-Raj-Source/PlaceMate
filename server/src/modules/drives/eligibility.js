export function checkEligibility(student, drive, now = new Date()) {
  const reasons = [];
  const criteria = drive.eligibility;
  if (student.cgpa < criteria.minCgpa) reasons.push(`CGPA must be at least ${criteria.minCgpa}`);
  if (criteria.branches.length && !criteria.branches.some((branch) => branch.toLowerCase() === student.branch.toLowerCase())) {
    reasons.push('Your branch is not eligible for this drive');
  }
  if (criteria.graduationYears.length && !criteria.graduationYears.includes(student.graduationYear)) {
    reasons.push('Your graduation year is not eligible for this drive');
  }
  if (drive.status !== 'open') reasons.push('This drive is not open for applications');
  if (drive.applicationOpensAt && now < drive.applicationOpensAt) reasons.push('Applications have not opened yet');
  if (now > drive.applicationDeadline) reasons.push('The application deadline has passed');
  return { eligible: reasons.length === 0, reasons };
}
