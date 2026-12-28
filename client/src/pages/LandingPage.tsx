import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BookOpen,
  ImageIcon,
  RotateCcw,
  Search,
  Sparkles,
} from "lucide-react";
import customAxios from "../utils/customAxios";
import summaryApi from "../services/SummaryAPI";
import Starfield from "../components/StarField";
import SeasonalLogo from "../components/SeasonalLogo";

interface Product {
  _id: string;
  name: string;
  price: number;
  coverImageUrl?: string;
  collectionId?: { name: string } | string | null;
}

const shuffleProducts = (items: Product[]) => {
  const shuffled = [...items];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [
      shuffled[swapIndex],
      shuffled[index],
    ];
  }
  return shuffled;
};

const formatPrice = (price: number) =>
  price === 0 ? "FREE" : `₦${Number(price).toFixed(2)}`;

const LandingPage = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [gamePicks, setGamePicks] = useState<Product[]>([]);
  const [pickedIndex, setPickedIndex] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await customAxios({ ...summaryApi.getAllProducts });
        if (!response.data?.success || !Array.isArray(response.data.data)) {
          throw new Error(
            "The products response was not in the expected format.",
          );
        }
        const shuffled = shuffleProducts(response.data.data);
        setProducts(shuffled);
        setGamePicks(shuffled.slice(0, 3));
      } catch (error) {
        console.error("Failed to load landing page products:", error);
        setLoadError(true);
      } finally {
        setIsLoading(false);
      }
    };

    void fetchProducts();
  }, []);

  const playAgain = () => {
    const shuffled = shuffleProducts(products);
    setProducts(shuffled);
    setGamePicks(shuffled.slice(0, 3));
    setPickedIndex(null);
  };

  const selectedProduct = pickedIndex === null ? null : gamePicks[pickedIndex];
  const shelfProducts = products
    .filter((product) => product._id !== selectedProduct?._id)
    .slice(0, 4);

  return (
    <div className="min-h-screen bg-neutral text-primary">
      <header className="border-b border-primary/10 bg-surface/80">
        <div className="container mx-auto flex items-center justify-between px-5 py-4 md:px-8">
          <Link to="/app" className="flex items-center gap-2.5 text-primary">
            <div className="flex h-9 w-9 items-center justify-center rounded-full">
              <SeasonalLogo className="h-9 w-9 object-contain" />
            </div>
            <span className="text-sm font-black tracking-[0.12em]">
              READ <span className="text-secondary">MARKET</span>
            </span>
          </Link>
          <nav
            aria-label="Main navigation"
            className="flex items-center gap-2 text-sm"
          >
            <Link
              to="/app/collections"
              className="hidden rounded-full px-4 py-2 font-semibold transition hover:bg-neutral sm:inline-flex"
            >
              Collections
            </Link>
            <Link
              to="/app/search"
              aria-label="Search products"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-primary/15 transition hover:border-secondary hover:text-secondary"
            >
              <Search size={16} />
            </Link>
            <Link
              to="/app/login"
              className="rounded-full bg-primary px-4 py-2 font-semibold text-white transition hover:bg-primary-hover"
            >
              Sign in
            </Link>
          </nav>
        </div>
      </header>

      <main>
        <div className="relative isolate overflow-hidden">
          <Starfield />
          <section className="landing-hero-layout container mx-auto px-5 py-10 md:px-8 md:py-14">
            <div className="mx-auto max-w-xl lg:mx-0">
              <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-secondary/10 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.12em] text-secondary">
                <Sparkles size={14} />A tiny discovery game
              </p>
              <h1 className="text-4xl font-black leading-[1.05] tracking-tight text-primary sm:text-5xl">
                Your next good find is
                <span className="block font-serif font-medium italic text-secondary">
                  one card away.
                </span>
              </h1>
              <p className="mt-4 max-w-lg text-base leading-7 text-muted">
                Pick a card. See what turns up. You might find something you
                didn’t know you were looking for.
              </p>
              <Link
                to="/app/search"
                className="mt-6 inline-flex items-center gap-2 font-bold text-primary transition hover:text-secondary"
              >
                Or search the whole market <ArrowRight size={17} />
              </Link>
            </div>

            <div className="mx-auto w-full max-w-md rounded-3xl border border-primary/10 bg-surface p-5 shadow-[0_16px_45px_rgba(16,58,63,0.10)] sm:p-7">
              <div className="mb-5 flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-secondary">
                    The mystery shelf
                  </p>
                  <h2 className="mt-1 text-xl font-black text-primary">
                    {selectedProduct ? "Your surprise pick" : "Choose a card"}
                  </h2>
                </div>
                <span className="rounded-full bg-neutral px-3 py-1 text-xs font-semibold text-muted">
                  {selectedProduct ? "Revealed!" : "1 pick"}
                </span>
              </div>

              {isLoading ? (
                <div
                  className="landing-mystery-grid"
                  aria-label="Loading cards"
                >
                  {[0, 1, 2].map((card) => (
                    <div
                      key={card}
                      className="landing-mystery-card animate-pulse rounded-2xl bg-neutral"
                    />
                  ))}
                </div>
              ) : gamePicks.length > 0 ? (
                selectedProduct ? (
                  <Link
                    to={`/app/product/${selectedProduct._id}`}
                    className="landing-revealed-card group relative block overflow-hidden rounded-2xl border border-secondary shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
                  >
                    {selectedProduct.coverImageUrl ? (
                      <img
                        src={selectedProduct.coverImageUrl}
                        alt={selectedProduct.name}
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center bg-neutral text-secondary">
                        <ImageIcon size={34} />
                      </div>
                    )}
                    <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-3 pt-10 text-white">
                      <span className="min-w-0">
                        <span className="block truncate text-sm font-bold">
                          {selectedProduct.name}
                        </span>
                        <span className="mt-0.5 block text-xs text-white/80">
                          {formatPrice(selectedProduct.price)}
                        </span>
                      </span>
                      <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-white px-3 py-1.5 text-xs font-bold text-primary transition group-hover:bg-secondary">
                        View <ArrowRight size={13} />
                      </span>
                    </span>
                  </Link>
                ) : (
                  <div
                    className="landing-mystery-grid"
                    style={{
                      gridTemplateColumns: `repeat(${gamePicks.length}, minmax(0, 1fr))`,
                      maxWidth: gamePicks.length < 3 ? "20rem" : undefined,
                      marginInline: "auto",
                    }}
                  >
                    {gamePicks.map((product, index) => (
                      <button
                        key={`${product._id}-${index}`}
                        type="button"
                        onClick={() => setPickedIndex(index)}
                        aria-label={`Pick mystery card ${index + 1}`}
                        className="landing-mystery-card group relative overflow-hidden rounded-2xl border border-primary/10 text-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
                      >
                        <span
                          className="absolute inset-0 flex flex-col items-center justify-center gap-2"
                          style={{
                            background:
                              "radial-gradient(circle at top right, rgba(46,192,197,0.55), transparent 55%), linear-gradient(145deg, #103a3f, #164c52)",
                          }}
                        >
                          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-white/10 transition group-hover:rotate-12 group-hover:scale-110">
                            <BookOpen size={19} />
                          </span>
                          <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/75">
                            Pick {index + 1}
                          </span>
                        </span>
                      </button>
                    ))}
                  </div>
                )
              ) : (
                <div className="rounded-2xl border border-dashed border-primary/20 bg-neutral/50 px-5 py-8 text-center">
                  <BookOpen className="mx-auto text-secondary" size={28} />
                  <p className="mt-3 text-sm font-semibold text-primary">
                    {loadError
                      ? "The cards couldn’t load just now."
                      : "No products on the shelf yet."}
                  </p>
                  <Link
                    to="/app/search"
                    className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-secondary hover:underline"
                  >
                    Browse marketplace <ArrowRight size={14} />
                  </Link>
                </div>
              )}

              {!isLoading && gamePicks.length > 0 && (
                <div className="mt-4 flex min-h-10 items-center justify-between gap-3">
                  <p className="text-xs text-muted">
                    {selectedProduct
                      ? "Want another surprise?"
                      : "No peeking. Pick the one that calls to you."}
                  </p>
                  {selectedProduct && (
                    <button
                      type="button"
                      onClick={playAgain}
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-2 text-xs font-bold text-primary transition hover:bg-neutral focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
                    >
                      <RotateCcw size={13} /> Play again
                    </button>
                  )}
                </div>
              )}
            </div>
          </section>
        </div>

        <section className="border-y border-primary/10 bg-surface/60 py-9 sm:py-11">
          <div className="container mx-auto px-5 md:px-8">
            <div className="mb-5 flex items-end justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-secondary">
                  Keep exploring
                </p>
                <h2 className="mt-1 text-2xl font-black tracking-tight text-primary">
                  More from the market
                </h2>
              </div>
              <Link
                to="/app/search"
                className="inline-flex shrink-0 items-center gap-1 text-sm font-bold text-primary transition hover:text-secondary"
              >
                See all <ArrowRight size={15} />
              </Link>
            </div>

            {shelfProducts.length > 0 ? (
              <div className="landing-products-grid">
                {shelfProducts.map((product) => (
                  <Link
                    key={product._id}
                    to={`/app/product/${product._id}`}
                    className="group min-w-0 overflow-hidden rounded-2xl border border-primary/10 bg-surface p-2.5 transition hover:-translate-y-1 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
                  >
                    <div className="landing-product-image overflow-hidden rounded-xl bg-neutral">
                      {product.coverImageUrl ? (
                        <img
                          src={product.coverImageUrl}
                          alt={product.name}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center text-secondary">
                          <ImageIcon size={25} />
                        </div>
                      )}
                    </div>
                    <div className="px-1 pb-1 pt-2.5">
                      <h3 className="line-clamp-1 text-sm font-bold text-primary">
                        {product.name}
                      </h3>
                      <p className="mt-1 text-xs font-semibold text-secondary">
                        {formatPrice(product.price)}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted">
                {isLoading
                  ? "Finding a few good things…"
                  : loadError
                    ? "Products could not be loaded just now."
                    : "More finds are on their way."}
              </p>
            )}
          </div>
        </section>

        <section className="container mx-auto flex flex-col items-start justify-between gap-4 px-5 py-8 sm:flex-row sm:items-center md:px-8">
          <div>
            <h2 className="font-bold text-primary">
              Find something worth keeping.
            </h2>
            <p className="mt-1 text-sm text-muted">
              Browse collections or search for something specific.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              to="/app/collections"
              className="rounded-full border border-primary/15 px-4 py-2 text-sm font-semibold transition hover:border-secondary hover:text-secondary"
            >
              Collections
            </Link>
            <Link
              to="/app/register"
              className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary-hover"
            >
              Join Read Market
            </Link>
          </div>
        </section>
      </main>

      <footer className="border-t border-primary/10 bg-surface py-5">
        <div className="container mx-auto flex flex-col items-center justify-between gap-3 px-5 text-xs text-muted sm:flex-row md:px-8">
          <Link to="/app" className="font-black tracking-[0.12em] text-primary">
            READ <span className="text-secondary">MARKET</span>
          </Link>
          <div className="flex items-center gap-5">
            <Link to="/app/collections" className="hover:text-primary">
              Collections
            </Link>
            <Link to="/app/search" className="hover:text-primary">
              Search
            </Link>
            <Link to="/app/login" className="hover:text-primary">
              Sign in
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
