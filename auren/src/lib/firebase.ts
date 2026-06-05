/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { initializeApp } from 'firebase/app';
import { getAuth, signInWithPopup, GoogleAuthProvider, onAuthStateChanged, User } from 'firebase/auth';
import firebaseConfig from '../../firebase-applet-config.json';

// Initialize Firebase App
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);

// Provider setup for Google OAuth with Gmail Send scope
export const provider = new GoogleAuthProvider();
provider.addScope('https://www.googleapis.com/auth/gmail.send');

// Clean in-memory token cache (never written to localStorage to protect integrity)
let isSigningIn = false;
let cachedAccessToken: string | null = null;

export const initAuth = (
  onAuthSuccess: (user: User, token: string) => void,
  onAuthFailure: () => void
) => {
  return onAuthStateChanged(auth, async (user: User | null) => {
    if (user) {
      if (cachedAccessToken) {
        onAuthSuccess(user, cachedAccessToken);
      } else if (!isSigningIn) {
        cachedAccessToken = null;
        onAuthFailure();
      }
    } else {
      cachedAccessToken = null;
      onAuthFailure();
    }
  });
};

export const googleSignIn = async (): Promise<{ user: User; accessToken: string } | null> => {
  try {
    isSigningIn = true;
    const result = await signInWithPopup(auth, provider);
    const credential = GoogleAuthProvider.credentialFromResult(result);
    if (!credential?.accessToken) {
      throw new Error('Failed to get access token from Google.');
    }
    cachedAccessToken = credential.accessToken;
    return { user: result.user, accessToken: cachedAccessToken };
  } catch (error) {
    console.error('OAuth Authentication failed:', error);
    throw error;
  } finally {
    isSigningIn = false;
  }
};

export const getAccessToken = async (): Promise<string | null> => {
  return cachedAccessToken;
};

export const logout = async () => {
  await auth.signOut();
  cachedAccessToken = null;
};

/**
 * Base64url encode a string for Gmail API raw message payload.
 */
function base64urlEncode(str: string): string {
  // UTF-8 friendly base64 encoding
  const utf8Bytes = new TextEncoder().encode(str);
  let binary = '';
  for (let i = 0; i < utf8Bytes.byteLength; i++) {
    binary += String.fromCharCode(utf8Bytes[i]);
  }
  return btoa(binary)
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');
}

export interface SendEmailParams {
  accessToken: string;
  to: string;
  subject: string;
  body: string;
  replyTo?: string;
  senderName?: string;
  fromEmail?: string;
}

/**
 * Send an email using standard MIME format via the REST Gmail API.
 */
export async function sendGmail({
  accessToken,
  to,
  subject,
  body,
  replyTo,
  senderName,
  fromEmail
}: SendEmailParams): Promise<any> {
  const mimeParts = [
    `To: ${to}`,
  ];

  if (fromEmail) {
    mimeParts.push(senderName ? `From: "${senderName}" <${fromEmail}>` : `From: ${fromEmail}`);
  } else if (senderName) {
    mimeParts.push(`From: "${senderName}"`);
  }

  if (replyTo) {
    mimeParts.push(`Reply-To: ${replyTo}`);
  }

  mimeParts.push(
    `Subject: ${subject}`,
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset="UTF-8"',
    'Content-Transfer-Encoding: 7bit',
    '',
    body
  );

  const rawMime = mimeParts.join('\r\n');
  const base64UrlSafe = base64urlEncode(rawMime);

  const response = await fetch('https://gmail.googleapis.com/gmail/v1/users/me/messages/send', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      raw: base64UrlSafe,
    }),
  });

  if (!response.ok) {
    const errorDetails = await response.text();
    console.error('Gmail API REST endpoint error:', errorDetails);
    throw new Error(`Gmail sending failed: ${errorDetails}`);
  }

  return response.json();
}
