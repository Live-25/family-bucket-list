import { useParams } from "react-router-dom";
import CategoryLayout from "../components/layout/CategoryLayout";

function TravelPage() {
  const { uid } = useParams();

  return (
    <CategoryLayout
      title="Travel"
      editable={!uid}
    />
  );
}

export default TravelPage;