import { useParams } from "react-router-dom";
import CategoryLayout from "../components/layout/CategoryLayout";

function FoodPage() {
  const { uid } = useParams();

  return (
    <CategoryLayout
      title="Food"
      editable={!uid}
    />
  );
}

export default FoodPage;