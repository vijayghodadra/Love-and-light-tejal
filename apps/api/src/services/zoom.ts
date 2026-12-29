import axios from 'axios';
import { config } from 'dotenv';

config();

const ZOOM_API_BASE = 'https://api.zoom.us/v2';

interface ZoomTokenResponse {
  access_token: string;
  token_type: string;
  expires_in: number;
}

interface CreateMeetingParams {
  topic: string;
  start_time: string;
  duration: number;
  timezone?: string;
  agenda?: string;
  settings?: {
    host_video?: boolean;
    participant_video?: boolean;
    join_before_host?: boolean;
    mute_upon_entry?: boolean;
    waiting_room?: boolean;
    auto_recording?: 'local' | 'cloud' | 'none';
  };
}

let accessToken: string | null = null;
let tokenExpiry: number = 0;

const getAccessToken = async (): Promise<string> => {
  // Check if we have a valid token
  if (accessToken && Date.now() < tokenExpiry) {
    return accessToken;
  }

  const accountId = process.env.ZOOM_ACCOUNT_ID;
  const clientId = process.env.ZOOM_CLIENT_ID;
  const clientSecret = process.env.ZOOM_CLIENT_SECRET;

  if (!accountId || !clientId || !clientSecret) {
    throw new Error('Zoom credentials not configured');
  }

  try {
    const response = await axios.post<ZoomTokenResponse>(
      'https://zoom.us/oauth/token',
      null,
      {
        params: {
          grant_type: 'account_credentials',
          account_id: accountId,
        },
        headers: {
          Authorization: `Basic ${Buffer.from(`${clientId}:${clientSecret}`).toString('base64')}`,
        },
      }
    );

    accessToken = response.data.access_token;
    tokenExpiry = Date.now() + (response.data.expires_in - 60) * 1000; // Refresh 1 minute before expiry

    return accessToken!;
  } catch (error) {
    console.error('Error getting Zoom access token:', error);
    throw error;
  }
};

export const createZoomMeeting = async (params: CreateMeetingParams) => {
  try {
    const token = await getAccessToken();

    const response = await axios.post(
      `${ZOOM_API_BASE}/users/me/meetings`,
      {
        topic: params.topic,
        type: 2, // Scheduled meeting
        start_time: params.start_time,
        duration: params.duration,
        timezone: params.timezone || 'Europe/London',
        agenda: params.agenda,
        settings: {
          host_video: params.settings?.host_video ?? true,
          participant_video: params.settings?.participant_video ?? true,
          join_before_host: params.settings?.join_before_host ?? true,
          mute_upon_entry: params.settings?.mute_upon_entry ?? true,
          waiting_room: params.settings?.waiting_room ?? false,
          auto_recording: params.settings?.auto_recording ?? 'cloud',
        },
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      }
    );

    return {
      id: response.data.id.toString(),
      meetingId: response.data.id,
      topic: response.data.topic,
      start_time: response.data.start_time,
      duration: response.data.duration,
      join_url: response.data.join_url,
      start_url: response.data.start_url,
      password: response.data.password || '',
    };
  } catch (error) {
    console.error('Error creating Zoom meeting:', error);
    throw error;
  }
};

export const getZoomMeeting = async (meetingId: string) => {
  try {
    const token = await getAccessToken();

    const response = await axios.get(
      `${ZOOM_API_BASE}/meetings/${meetingId}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    return response.data;
  } catch (error) {
    console.error('Error getting Zoom meeting:', error);
    throw error;
  }
};

export const deleteZoomMeeting = async (meetingId: string) => {
  try {
    const token = await getAccessToken();

    await axios.delete(`${ZOOM_API_BASE}/meetings/${meetingId}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return true;
  } catch (error) {
    console.error('Error deleting Zoom meeting:', error);
    throw error;
  }
};

export const getMeetingRecordings = async (meetingId: string) => {
  try {
    const token = await getAccessToken();

    const response = await axios.get(
      `${ZOOM_API_BASE}/meetings/${meetingId}/recordings`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    return response.data;
  } catch (error) {
    console.error('Error getting Zoom recordings:', error);
    throw error;
  }
};

export const generateICSFile = (
  title: string,
  description: string,
  startTime: Date,
  duration: number,
  joinUrl: string
): string => {
  const endTime = new Date(startTime.getTime() + duration * 60000);

  const formatDate = (date: Date): string => {
    return date.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
  };

  const icsContent = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Premium Coaching//EN
BEGIN:VEVENT
UID:${Date.now()}@premiumcoaching.co.uk
DTSTAMP:${formatDate(new Date())}
DTSTART:${formatDate(startTime)}
DTEND:${formatDate(endTime)}
SUMMARY:${title}
DESCRIPTION:${description}\\n\\nJoin URL: ${joinUrl}
URL:${joinUrl}
STATUS:CONFIRMED
END:VEVENT
END:VCALENDAR`;

  return icsContent;
};

export default {
  createZoomMeeting,
  getZoomMeeting,
  deleteZoomMeeting,
  getMeetingRecordings,
  generateICSFile,
};
