import {defineSecret} from "firebase-functions/params";

/**
 * Secret Manager values used by the Cloud Functions.
 *
 * Each one must exist in the project before a deploy. Create it with:
 *   firebase functions:secrets:set SPOTIFY_CLIENT_ID
 * A deploy fails if a secret is missing.
 */
export const spotifyClientId = defineSecret("SPOTIFY_CLIENT_ID");
export const spotifyClientSecret = defineSecret("SPOTIFY_CLIENT_SECRET");
export const emailUser = defineSecret("EMAIL_USER");
export const emailPass = defineSecret("EMAIL_PASS");
