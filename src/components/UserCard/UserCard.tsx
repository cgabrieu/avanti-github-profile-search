import type { GitHubUser } from '../../types/github';
import styles from './UserCard.module.css';

interface UserCardProps {
  user: GitHubUser;
}

function UserCard({ user }: UserCardProps) {
  return (
    <div className={styles.card}>
      <div className={styles.content}>
        <img
          className={styles.avatar}
          src={user.avatar_url}
          alt={`Avatar de ${user.login}`}
        />
        <div className={styles.info}>
          <h2 className={styles.name}>{user.name || user.login}</h2>
          {user.bio && <p className={styles.bio}>{user.bio}</p>}
        </div>
      </div>
    </div>
  );
}

export default UserCard;
