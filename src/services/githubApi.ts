import type { GitHubUser } from '../types/github';

const BASE_URL = 'https://api.github.com/users';

export type GitHubApiErrorCode =
  'NOT_FOUND' | 'RATE_LIMIT' | 'NETWORK' | 'UNKNOWN';

export class GitHubApiError extends Error {
  code: GitHubApiErrorCode;

  constructor(message: string, code: GitHubApiErrorCode) {
    super(message);
    this.name = 'GitHubApiError';
    this.code = code;
  }
}

export const fetchGitHubUser = async (
  username: string,
): Promise<GitHubUser> => {
  let response: Response;

  try {
    response = await fetch(`${BASE_URL}/${username}`);
  } catch {
    throw new GitHubApiError(
      'Sem conexão com a internet. Verifique sua rede e tente novamente.',
      'NETWORK',
    );
  }

  if (!response.ok) {
    switch (response.status) {
      case 404:
        throw new GitHubApiError(
          'Nenhum perfil foi encontrado com esse nome de usuário. Tente novamente',
          'NOT_FOUND',
        );
      case 403:
      case 429:
        throw new GitHubApiError(
          'Limite de requisições atingido. Tente novamente em alguns minutos.',
          'RATE_LIMIT',
        );
      default:
        throw new GitHubApiError(
          'Não foi possível buscar o perfil. Tente novamente mais tarde.',
          'UNKNOWN',
        );
    }
  }

  const data = await response.json();
  return {
    login: data.login,
    name: data.name,
    avatar_url: data.avatar_url,
    bio: data.bio,
  };
};
