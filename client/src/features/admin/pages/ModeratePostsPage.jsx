import ModeratePostsContent from '../components/ModeratePostsContent';
import useModeratePosts from '../hooks/useModeratePosts';
export default function ModeratePostsPage() {
  return <ModeratePostsContent {...useModeratePosts()} />;
}
