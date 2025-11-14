// Simple auth service - will be replaced with real Cognito later
export const getCurrentUserRole = async () => {
  return 'tester'; // Default role for now
};

export const getCurrentUserEmail = async () => {
  return 'tester@mini-jira.com'; // Default email for now
};

export const getAuthToken = async () => {
  return ''; // No token needed for now
};