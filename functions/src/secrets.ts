import {defineSecret} from "firebase-functions/params";

/**
 * Secret Manager values used by the Cloud Functions.
 *
 * An interactive `firebase deploy` asks for a value when a secret is
 * missing. A non-interactive deploy (CI) fails instead, so create them
 * first:
 *   firebase functions:secrets:set SPOTIFY_CLIENT_ID
 * For the emulator, put the same names in functions/.secret.local.
 */
export const spotifyClientId = defineSecret("SPOTIFY_CLIENT_ID");
export const spotifyClientSecret = defineSecret("SPOTIFY_CLIENT_SECRET");
export const emailUser = defineSecret("EMAIL_USER");
export const emailPass = defineSecret("EMAIL_PASS");
