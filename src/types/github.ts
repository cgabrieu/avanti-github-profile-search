export interface GitHubUser {
  name: string;
  login: string;
  avatar_url: string;
  bio: string | null;
}

export interface GitHubError {
  message: string;
}
