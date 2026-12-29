import { Router, Request, Response, NextFunction } from 'express';
import { db } from '@premium-coaching/db';
import { sessions, recordings, attendance, enrollments, cohorts } from '@premium-coaching/db/schema';
import { AppError } from '../middleware/errorHandler';
import { authenticate, AuthRequest } from '../middleware/auth';
import { createZoomMeeting, getMeetingRecordings, generateICSFile } from '../services/zoom';
import { sendEmail } from '../services/email';

const router = Router();

// Get user's sessions
router.get('/my-sessions', authenticate, async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const userId = req.user!.userId;

    // Get user's enrollments
    const userEnrollments = await db.query.enrollments.findMany({
      where: (enrollments: any, { eq, and }: any) =>
        and(
          eq(enrollments.userId, userId),
          eq(enrollments.status, 'active')
        ),
    });

    const cohortIds = userEnrollments.map((e: any) => e.cohortId);

    // Get sessions for enrolled cohorts
    const userSessions = await db.query.sessions.findMany({
      where: (sessions: any, { inArray, gte }: any) =>
        inArray(sessions.cohortId, cohortIds),
      orderBy: (sessions: any, { asc }: any) => [asc(sessions.scheduledAt)],
      with: {
        program: true,
        recordings: true,
      },
    });

    // Get attendance for each session
    const sessionsWithAttendance = await Promise.all(
      userSessions.map(async (session: any) => {
        const userAttendance = await db.query.attendance.findFirst({
          where: (attendance: any, { eq, and }: any) =>
            and(
              eq(attendance.sessionId, session.id),
              eq(attendance.userId, userId)
            ),
        });
        return {
          ...session,
          attendance: userAttendance,
        };
      })
    );

    res.json({
      success: true,
      data: sessionsWithAttendance,
    });
  } catch (error) {
    next(error);
  }
});

// Get session by ID
router.get('/:id', authenticate, async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const userId = req.user!.userId;

    const session = await db.query.sessions.findFirst({
      where: (sessions: any, { eq }: any) => eq(sessions.id, id),
      with: {
        program: true,
        cohort: true,
        recordings: true,
      },
    });

    if (!session) {
      throw new AppError('Session not found', 404);
    }

    // Check if user is enrolled
    const enrollment = await db.query.enrollments.findFirst({
      where: (enrollments: any, { eq, and }: any) =>
        and(
          eq(enrollments.userId, userId),
          eq(enrollments.cohortId, session.cohortId),
          eq(enrollments.status, 'active')
        ),
    });

    // Get user attendance
    const userAttendance = await db.query.attendance.findFirst({
      where: (attendance: any, { eq, and }: any) =>
        and(
          eq(attendance.sessionId, id),
          eq(attendance.userId, userId)
        ),
    });

    // Generate ICS file if session is upcoming
    let icsContent = null;
    if (new Date(session.scheduledAt) > new Date()) {
      icsContent = generateICSFile(
        session.title,
        session.description || '',
        new Date(session.scheduledAt),
        session.duration,
        session.zoomJoinUrl || ''
      );
    }

    res.json({
      success: true,
      data: {
        ...session,
        isEnrolled: !!enrollment,
        attendance: userAttendance,
        icsContent,
      },
    });
  } catch (error) {
    next(error);
  }
});

// Admin: Create session
router.post('/admin/create', authenticate, async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    if (req.user!.role !== 'admin' && req.user!.role !== 'cohost') {
      throw new AppError('Not authorized', 403);
    }

    const { cohortId, programId, title, description, scheduledAt, duration } = req.body;

    // Create Zoom meeting
    const zoomMeeting = await createZoomMeeting({
      topic: title,
      start_time: scheduledAt,
      duration: duration || 60,
      agenda: description,
    });

    // Create session
    const [session] = await db.insert(sessions).values({
      cohortId,
      programId,
      title,
      description,
      scheduledAt: new Date(scheduledAt),
      duration: duration || 60,
      zoomMeetingId: zoomMeeting.id,
      zoomJoinUrl: zoomMeeting.join_url,
      zoomStartUrl: zoomMeeting.start_url,
      zoomPassword: zoomMeeting.password,
    }).returning();

    // Get enrolled users and send reminders
    const enrollmentsList = await db.query.enrollments.findMany({
      where: (enrollments: any, { eq, and }: any) =>
        and(
          eq(enrollments.cohortId, cohortId),
          eq(enrollments.status, 'active')
        ),
      with: {
        user: true,
      },
    });

    // Send session reminders (24 hours before and 1 hour before would be handled by cron jobs)
    for (const enrollment of enrollmentsList) {
      if (enrollment.user) {
        await sendEmail({
          to: enrollment.user.email,
          subject: `New Session Scheduled: ${title}`,
          type: 'session_reminder',
          data: {
            name: enrollment.user.firstName,
            sessionTitle: title,
            sessionDate: new Date(scheduledAt).toLocaleDateString(),
            sessionTime: new Date(scheduledAt).toLocaleTimeString(),
            joinLink: zoomMeeting.join_url,
          },
        });
      }
    }

    res.status(201).json({
      success: true,
      data: session,
    });
  } catch (error) {
    next(error);
  }
});

// Admin: Update recording
router.post('/admin/update-recording', authenticate, async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    if (req.user!.role !== 'admin' && req.user!.role !== 'cohost') {
      throw new AppError('Not authorized', 403);
    }

    const { sessionId, recordingUrl, title, description } = req.body;

    // Get session
    const session = await db.query.sessions.findFirst({
      where: (sessions: any, { eq }: any) => eq(sessions.id, sessionId),
    });

    if (!session) {
      throw new AppError('Session not found', 404);
    }

    // Create or update recording
    const existingRecording = await db.query.recordings.findFirst({
      where: (recordings: any, { eq }: any) => eq(recordings.sessionId, sessionId),
    });

    let recording;
    if (existingRecording) {
      [recording] = await db.update(recordings)
        .set({
          recordingUrl,
          title: title || existingRecording.title,
          description: description || existingRecording.description,
          isPublished: true,
          publishedAt: new Date(),
        })
        .where(({ id }: any) => id === existingRecording.id)
        .returning();
    } else {
      [recording] = await db.insert(recordings).values({
        sessionId,
        title: title || session.title,
        description,
        recordingUrl,
        isPublished: true,
        publishedAt: new Date(),
      }).returning();
    }

    // Notify enrolled users
    const enrollmentsList = await db.query.enrollments.findMany({
      where: (enrollments: any, { eq, and }: any) =>
        and(
          eq(enrollments.cohortId, session.cohortId),
          eq(enrollments.status, 'active')
        ),
      with: {
        user: true,
      },
    });

    for (const enrollment of enrollmentsList) {
      if (enrollment.user) {
        await sendEmail({
          to: enrollment.user.email,
          subject: `Recording Available: ${session.title}`,
          type: 'recording_available',
          data: {
            name: enrollment.user.firstName,
            sessionTitle: session.title,
          },
        });
      }
    }

    res.json({
      success: true,
      data: recording,
    });
  } catch (error) {
    next(error);
  }
});

export default router;
