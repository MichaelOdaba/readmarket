import { useEffect, useState } from "react";
import { ShoppingCart, Loader, ImageIcon } from "lucide-react";
import customAxios from "../utils/customAxios";
import summaryApi from "../services/SummaryAPI";
import { toast } from "sonner";
import { useProductNavigation } from "../hooks/HandleCardClick";

interface Product {
  _id: string;
  name: string;
  description: string;
  price: number;
  coverImageUrl: string;
  seller: {
    _id: string;
    firstName: string;
    lastName: string;
  };
  collectionId: {
    id: string;
    name: string;
  } | null;
  createdAt: string;
}

interface ProductsGridProps {
  limit?: number;
  featured?: boolean;
}

/**
 * ProductsGrid Component
 * Displays products in a responsive grid layout
 * Can be used on home page or dedicated products page
 *
 * Props:
 * - limit: Number of products to display (default: all)
 * - featured: If true, shows only featured products
 */
const ProductsGrid: React.FC<ProductsGridProps> = ({ limit }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setIsLoading(true);
        const response = await customAxios({
          ...summaryApi.getAllProducts,
        });
        //log response.data to console
        console.log("Products API Response:", response.data);

        if (response.data.success) {
          let productsData = response.data.data;

          // Filter by limit if provided
          if (limit) {
            productsData = productsData.slice(0, limit);
          }

          setProducts(productsData);
        }
      } catch (err) {
        console.error("Failed to fetch products:", err);
        setError("Failed to load products. Please try again later.");
        toast.error("Failed to load products");
      } finally {
        setIsLoading(false);
      }
    };

    fetchProducts();
  }, [limit]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <Loader className="animate-spin text-primary" size={40} />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-96 bg-red-50 rounded-lg px-6 py-4">
        <div className="text-center">
          <p className="text-red-600 font-semibold">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="mt-3 btn-primary text-sm"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-96 bg-neutral-100 rounded-lg">
        <div className="text-center">
          <p className="text-secondary font-semibold">No products found</p>
          <p className="text-sm text-secondary mt-1">
            Products will appear here soon
          </p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div>
        <h5 className="text-xl md:text-2xl font-bold text-primary mb-2">
          Popular Products
        </h5>
      </div>
      {/* Grid Container */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4 xl:grid-cols-5">
        {products.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
    </div>
  );
};

/**
 * Individual Product Card Component
 * Displays product information in a card format
 */
const ProductCard: React.FC<{ product: Product }> = ({ product }) => {
  const { handleCardClick } = useProductNavigation();

  const handleAddToCart = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    toast.success("Added to cart!");
  };

  return (
    <article
      role="button"
      tabIndex={0}
      onClick={() => handleCardClick(product._id)}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          handleCardClick(product._id);
        }
      }}
      className="group cursor-pointer overflow-hidden rounded-2xl border border-neutral-200/80 bg-surface shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-neutral-100">
        {product.coverImageUrl ? (
          <img
            src={product.coverImageUrl}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-secondary">
            <ImageIcon size={32} />
          </div>
        )}

        <span className="absolute left-3 top-3 max-w-[calc(100%-1.5rem)] truncate rounded-full bg-surface/95 px-2.5 py-1 text-[11px] font-semibold text-primary shadow-sm backdrop-blur">
          {product.collectionId?.name || "Uncategorized"}
        </span>

        <div className="absolute inset-0 flex items-center justify-center gap-2 bg-primary/55 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100">
          <button
            type="button"
            onClick={handleAddToCart}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-primary shadow-lg transition-transform hover:scale-105"
            title="Add to cart"
            aria-label={`Add ${product.name} to cart`}
          >
            <ShoppingCart size={18} />
          </button>
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              handleCardClick(product._id);
            }}
            className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white shadow-lg transition-transform hover:scale-105"
          >
            View Details
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-2 p-3 md:p-4">
        <h3 className="line-clamp-1 text-sm font-bold leading-snug text-primary transition-colors group-hover:text-secondary md:text-base">
          {product.name}
        </h3>

        <div className="flex items-end justify-between border-t border-neutral-200 pt-2">
          <div>
            <p className="text-[11px] text-secondary">Starting at</p>
            <p className="text-lg font-bold text-primary">
              {product.price === 0
                ? "FREE"
                : `₦${Number(product.price).toFixed(2)}`}
            </p>
          </div>
          <button
            type="button"
            onClick={handleAddToCart}
            className="hidden h-9 w-9 items-center justify-center rounded-full bg-accent text-white shadow-sm transition hover:scale-105 lg:flex"
            title="Add to cart"
            aria-label={`Add ${product.name} to cart`}
          >
            <ShoppingCart size={16} />
          </button>
        </div>
      </div>
    </article>
  );
};

export default ProductsGrid;
