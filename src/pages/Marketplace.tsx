import {
  Search,
  SlidersHorizontal,
} from "lucide-react";

import {
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  useSearchParams,
} from "react-router-dom";

import ProductCard from "../components/ProductCard";
import EmptyState from "../components/EmptyState";
import LoadingState from "../components/LoadingState";

import { products } from "../data/products";

import type {
  Category,
  Condition,
} from "../types";

export default function Marketplace() {
  const [
    searchParams,
    setSearchParams,
  ] = useSearchParams();

  /*
   * Read filters from URL
   */

  const initialSearch =
    searchParams.get("search") || "";

  const initialCategory =
    searchParams.get("category");

  const initialCondition =
    searchParams.get("condition");

  const initialSort =
    searchParams.get("sort") ||
    "newest";

  const [search, setSearch] =
    useState(initialSearch);

  const [category, setCategory] =
    useState<"All" | Category>(
      initialCategory
        ? (initialCategory as Category)
        : "All"
    );

  const [condition, setCondition] =
    useState<"All" | Condition>(
      initialCondition
        ? (initialCondition as Condition)
        : "All"
    );

  const [sort, setSort] =
    useState(initialSort);

  const [loading, setLoading] =
    useState(true);

  /*
   * Simulate API loading
   */

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 700);

    return () => {
      clearTimeout(timer);
    };
  }, []);

  /*
   * Update URL whenever filters change
   */

  useEffect(() => {
    const params: Record<
      string,
      string
    > = {};

    if (search.trim()) {
      params.search =
        search.trim();
    }

    if (category !== "All") {
      params.category =
        category;
    }

    if (condition !== "All") {
      params.condition =
        condition;
    }

    if (sort !== "newest") {
      params.sort = sort;
    }

    setSearchParams(
      params,
      {
        replace: true,
      }
    );
  }, [
    search,
    category,
    condition,
    sort,
    setSearchParams,
  ]);

  /*
   * Filter and sort products
   */

  const filteredProducts =
    useMemo(() => {
      const result =
        products.filter((product) => {

          const matchesSearch =
            product.title
              .toLowerCase()
              .includes(
                search.toLowerCase()
              );

          const matchesCategory =
            category === "All" ||
            product.category ===
              category;

          const matchesCondition =
            condition === "All" ||
            product.condition ===
              condition;

          return (
            matchesSearch &&
            matchesCategory &&
            matchesCondition
          );
        });

      return [...result].sort(
        (a, b) => {

          if (sort === "low") {
            return (
              a.price -
              b.price
            );
          }

          if (sort === "high") {
            return (
              b.price -
              a.price
            );
          }

          return (
            new Date(
              b.createdAt
            ).getTime() -
            new Date(
              a.createdAt
            ).getTime()
          );
        }
      );
    }, [
      search,
      category,
      condition,
      sort,
    ]);

  return (
    <div className="page">

      {/* HERO */}

      <section className="hero">

        <div>

          <span className="eyebrow">
            THE COLLECTOR COMMUNITY
          </span>

          <h1>
            Find pieces worth
            <br />

            <span>
              collecting.
            </span>
          </h1>

          <p>
            Discover unique collectibles,
            connect with sellers, and build
            a collection you're proud of.
          </p>

        </div>

      </section>

      {/* SECTION HEADER */}

      <div className="section-heading">

        <div>

          <h2>
            Marketplace
          </h2>

          <p>
            Browse collectibles from
            trusted sellers.
          </p>

        </div>

        {!loading && (
          <span className="result-count">
            {filteredProducts.length} items
          </span>
        )}

      </div>

      {/* FILTERS */}

      <div className="filters">

        {/* SEARCH */}

        <div className="search-box">

          <Search size={19} />

          <input
            type="search"
            placeholder="Search collectibles..."
            value={search}
            onChange={(event) =>
              setSearch(
                event.target.value
              )
            }
            aria-label="Search collectibles"
          />

        </div>

        {/* CATEGORY */}

        <div className="filter-control">

          <SlidersHorizontal
            size={17}
          />

          <select
            value={category}
            onChange={(event) =>
              setCategory(
                event.target.value as
                  | "All"
                  | Category
              )
            }
            aria-label="Filter by category"
          >

            <option value="All">
              All Categories
            </option>

            <option value="Coins">
              Coins
            </option>

            <option value="Stamps">
              Stamps
            </option>

            <option value="Minerals">
              Minerals
            </option>

            <option value="Comics">
              Comics
            </option>

            <option value="Cards">
              Cards
            </option>

            <option value="Toys">
              Toys
            </option>

          </select>

        </div>

        {/* CONDITION */}

        <div className="filter-control">

          <select
            value={condition}
            onChange={(event) =>
              setCondition(
                event.target.value as
                  | "All"
                  | Condition
              )
            }
            aria-label="Filter by condition"
          >

            <option value="All">
              All Conditions
            </option>

            <option value="Mint">
              Mint
            </option>

            <option value="Excellent">
              Excellent
            </option>

            <option value="Good">
              Good
            </option>

            <option value="Fair">
              Fair
            </option>

          </select>

        </div>

        {/* SORT */}

        <div className="filter-control">

          <select
            value={sort}
            onChange={(event) =>
              setSort(
                event.target.value
              )
            }
            aria-label="Sort products"
          >

            <option value="newest">
              Newest
            </option>

            <option value="low">
              Price: Low to High
            </option>

            <option value="high">
              Price: High to Low
            </option>

          </select>

        </div>

      </div>

      {/* CONTENT */}

      {loading ? (

        <LoadingState />

      ) : filteredProducts.length ===
        0 ? (

        <EmptyState
          title="No collectibles found"
          message="Try changing your search or filters to find more collectibles."
        />

      ) : (

        <div className="product-grid">

          {filteredProducts.map(
            (product) => (

              <ProductCard
                key={product.id}
                product={product}
              />

            )
          )}

        </div>

      )}

    </div>
  );
}