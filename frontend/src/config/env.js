const getEnv = (key, fallback) => {
  const runtimeValue = window._env_ && window._env_[key];
  if (runtimeValue !== undefined && runtimeValue !== '') return runtimeValue;

  const buildValue = process.env[key];
  return buildValue === undefined || buildValue === '' ? fallback : buildValue;
};

export const AUTH_API_URL = getEnv('REACT_APP_AUTH_API_URL', 'http://localhost:3001/api');
export const STREAMING_API_URL = getEnv('REACT_APP_STREAMING_API_URL', 'http://localhost:3002/api');
export const STREAMING_PUBLIC_URL = getEnv('REACT_APP_STREAMING_PUBLIC_URL', 'http://localhost:3002');
export const ADMIN_API_URL = getEnv('REACT_APP_ADMIN_API_URL', 'http://localhost:3003/api/admin');
export const CHAT_API_URL = getEnv('REACT_APP_CHAT_API_URL', 'http://localhost:3004/api/chat');
export const CHAT_SOCKET_URL = getEnv('REACT_APP_CHAT_SOCKET_URL', 'http://localhost:3004');
