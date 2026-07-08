import type { GitHubUser } from '../types/github';

const BASE_URL = 'https://api.github.com/users';

export const fetchGitHubUser = async (
  username: string,
): Promise<GitHubUser> => {
  const response = await fetch(`${BASE_URL}/${username}`);

  if (!response.ok) {
    if (response.status === 404) {
      throw new Error('User not found');
    }

    throw new Error('API Error');
  }

  const data = await response.json();
  return {
    login: data.login,
    name: data.name,
    avatar_url: data.avatar_url,
    bio: data.bio,
  };
};
