export interface ContactFormPayload {
  fullName: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  privacyConsent: boolean;
}

export interface EventRegistrationPayload {
  eventId: string;
  eventSlug: string;
  eventTitle: string;
  fullName: string;
  email: string;
  phone?: string;
  attendees: number;
  accessibilityNeeds?: string;
  notes?: string;
  privacyConsent: boolean;
}

export interface SubmissionResult {
  status: 'demo_recorded';
  referenceId: string;
  timestamp: string;
  notice: string;
}

/**
 * Replaceable form submission adapter.
 * Currently operates strictly in transparent demonstration mode — no message
 * or registration is transmitted externally until a verified backend endpoint is configured.
 */
export async function submitContactInquiry(
  payload: ContactFormPayload
): Promise<SubmissionResult> {
  await new Promise((resolve) => setTimeout(resolve, 450));
  const ref = `INQ-DEMO-${Math.floor(1000 + Math.random() * 9000)}`;
  return {
    status: 'demo_recorded',
    referenceId: ref,
    timestamp: new Date().toLocaleTimeString([], {hour: '2-digit', minute: '2-digit'}),
    notice: `Thank you, ${payload.fullName}. This website is currently running in prototype demonstration mode, so your message has not been sent to the temple. To reach Hai Duc Buddhist Pagoda directly, please call 306-565-0539.`,
  };
}

export async function submitEventRegistrationDemo(
  payload: EventRegistrationPayload
): Promise<SubmissionResult> {
  await new Promise((resolve) => setTimeout(resolve, 450));
  const ref = `EVT-DEMO-${Math.floor(1000 + Math.random() * 9000)}`;
  return {
    status: 'demo_recorded',
    referenceId: ref,
    timestamp: new Date().toLocaleTimeString([], {hour: '2-digit', minute: '2-digit'}),
    notice: `Demonstration registration preview recorded locally for ${payload.fullName} (${payload.attendees} ${payload.attendees === 1 ? 'attendee' : 'attendees'}). Because no registration backend is connected yet, this preview has NOT been sent to the temple and no seat has been reserved. Please confirm official schedules by calling Hai Duc Buddhist Pagoda at 306-565-0539.`,
  };
}
