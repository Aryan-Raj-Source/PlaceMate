import { Application } from '../../models/Application.js';
import { JobDrive } from '../../models/JobDrive.js';
import { StudentProfile } from '../../models/StudentProfile.js';
import { listApplicationsForDashboard } from '../applications/application.service.js';

function statusCounts(applications) {
  return applications.reduce((counts, application) => {
    counts[application.status] = (counts[application.status] || 0) + 1;
    return counts;
  }, {});
}

export async function getDashboard(user) {
  const applications = await listApplicationsForDashboard(user);
  if (user.role === 'student') {
    const student = await StudentProfile.findOne({ userId: user._id });
    const activeDrives = await JobDrive.countDocuments({ status: 'open', applicationDeadline: { $gte: new Date() } });
    return { role: user.role, applicationCount: applications.length, statuses: statusCounts(applications), activeDriveCount: activeDrives };
  }
  if (user.role === 'recruiter') {
    const driveCount = await JobDrive.countDocuments({ recruiterId: user._id });
    const openDriveCount = await JobDrive.countDocuments({ recruiterId: user._id, status: 'open' });
    return { role: user.role, driveCount, openDriveCount, applicantCount: applications.length, statuses: statusCounts(applications) };
  }
  const [driveCount, openDriveCount, studentCount, recruiterCount] = await Promise.all([
    JobDrive.countDocuments(),
    JobDrive.countDocuments({ status: 'open' }),
    StudentProfile.countDocuments(),
    (await import('../../models/RecruiterProfile.js')).RecruiterProfile.countDocuments(),
  ]);
  return { role: user.role, driveCount, openDriveCount, studentCount, recruiterCount, applicationCount: applications.length, statuses: statusCounts(applications) };
}
