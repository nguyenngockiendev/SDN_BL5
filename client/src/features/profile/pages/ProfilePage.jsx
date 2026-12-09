import ProfileContent from '../components/ProfileContent';
import useProfile from '../hooks/useProfile';
export default function ProfilePage() {
  return <ProfileContent {...useProfile()} />;
}
