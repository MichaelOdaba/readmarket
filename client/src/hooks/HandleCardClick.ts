import { useNavigate } from "react-router-dom";

export const useProductNavigation = () => {
  const navigate = useNavigate();

  const handleCardClick = (productId: string) => {
    navigate(`/app/product/${productId}`);
  };

  return { handleCardClick };
};
