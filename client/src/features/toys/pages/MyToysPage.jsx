import MyToysContent from '../components/MyToysContent';
import useMyToys from '../hooks/useMyToys';
export default function MyToysPage() {
  return <MyToysContent {...useMyToys()} />;
}
