import { SearchIcon, ArrowLeft, ImageIcon } from "lucide-react";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import summaryApi from "../services/SummaryAPI";
import customAxios from "../utils/customAxios";
import { useProductNavigation } from "../hooks/HandleCardClick";

// Optional: define an interface for your Product if you're in TypeScript
interface Product {
  _id: string;
  name: string;
  description: string;
  price: number;
  coverImageUrl?: string;
}

const SearchPage = () => {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const { handleCardClick } = useProductNavigation();

  useEffect(() => {
    // If the input is empty or just spaces, clear the results and stop
    if (!query.trim()) {
      setProducts([]);
      return;
    }

    // Debounce: wait 400ms after the user stops typing
    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const response = await customAxios({
          ...summaryApi.getAllProducts,
          params: {
            search: query.trim(),
          },
        });

        // Remember:
        // response.data = { message, success, data, count }
        // response.data.data = the actual products array
        if (response.data?.success) {
          setProducts(response.data.data);
        }
      } catch (error) {
        console.error("Error searching products:", error);
      } finally {
        setLoading(false);
      }
    }, 400);

    // Cancel the timer if the user types another letter within 400ms
    return () => clearTimeout(timer);
  }, [query]);

  return (
    <section className="container section">
      <button
        type="button"
        onClick={() => navigate(-1)}
        className="mb-6 inline-flex items-center gap-2 text-primary hover:text-secondary"
      >
        <ArrowLeft size={18} />
        Back
      </button>

      <div className="mx-auto max-w-2xl">
        <h1 className="mb-2 text-3xl font-bold text-primary">
          Search resources
        </h1>
        <p className="mb-6 text-secondary-text">
          Find ebooks, PDFs, and study materials.
        </p>

        {/* Input Box */}
        <label className="search-surface input flex w-full items-center gap-3 rounded-full">
          <SearchIcon className="search-icon shrink-0" />
          <input
            autoFocus
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search for a resource"
            className="w-full bg-transparent outline-none"
            aria-label="Search resources"
          />
        </label>

        {/* Loading Indicator */}
        {loading && (
          <p className="mt-4 text-sm text-secondary-text">Searching...</p>
        )}

        {/* Results Grid */}
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {!loading &&
            products.map((product) => (
              <button
                key={product._id}
                type="button"
                className="group flex min-w-0 items-center gap-4 rounded-xl border bg-surface p-3 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-primary hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                onClick={() => handleCardClick(product._id)}
              >
                <div className="h-24 w-20 shrink-0 overflow-hidden rounded-lg bg-neutral-100">
                  {product.coverImageUrl ? (
                    <img
                      src={product.coverImageUrl}
                      alt={product.name}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      loading="lazy"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-secondary-text">
                      <ImageIcon size={24} />
                    </div>
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="line-clamp-2 font-semibold text-primary">
                    {product.name}
                  </h3>
                  {product.description && (
                    <p className="mt-1 line-clamp-2 text-xs text-secondary-text">
                      {product.description}
                    </p>
                  )}
                  <span className="mt-2 block font-bold text-primary">
                    ${product.price}
                  </span>
                </div>
              </button>
            ))}

          {/* Empty State: Only shows if searched, not loading, and 0 results found */}
          {!loading && query.trim() && products.length === 0 && (
            <p className="mt-6 text-center text-sm text-secondary-text">
              No results found for "{query}".
            </p>
          )}
        </div>
      </div>
    </section>
  );
};

export default SearchPage;
