import {
  Search,
  RefreshCw,
} from "lucide-react";

import {
  useEffect,
  useMemo,
  useState,
} from "react";

import PostCard from "../components/PostCard";
import EmptyState from "../components/EmptyState";
import LoadingState from "../components/LoadingState";

import { posts } from "../data/posts";

import type { Category } from "../types";

export default function Community() {

  const [search, setSearch] =
    useState("");

  const [category, setCategory] =
    useState<"All" | Category>(
      "All"
    );

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState(false);

  useEffect(() => {

    const timer = setTimeout(() => {
      setLoading(false);
    }, 700);

    return () =>
      clearTimeout(timer);

  }, []);

  const filteredPosts =
    useMemo(() => {

      return posts.filter((post) => {

        const searchMatch =
          post.productTitle
            .toLowerCase()
            .includes(
              search.toLowerCase()
            ) ||
          post.caption
            .toLowerCase()
            .includes(
              search.toLowerCase()
            ) ||
          post.userName
            .toLowerCase()
            .includes(
              search.toLowerCase()
            );

        const categoryMatch =
          category === "All" ||
          post.category ===
            category;

        return (
          searchMatch &&
          categoryMatch
        );

      });

    }, [
      search,
      category,
    ]);

  const retryLoading = () => {

    setError(false);
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
    }, 700);

  };

  return (
    <div className="page">

      <div className="section-heading">

        <div>

          <span className="eyebrow">
            COMMUNITY
          </span>

          <h1>
            Collector stories.
          </h1>

          <p>
            See what collectors are
            discovering and sharing.
          </p>

        </div>

      </div>

      <div className="filters">

        <div className="search-box">

          <Search size={19} />

          <input
            type="text"
            placeholder="Search posts..."
            value={search}
            onChange={(event) =>
              setSearch(
                event.target.value
              )
            }
          />

        </div>

        <div className="filter-control">

          <select
            value={category}
            onChange={(event) =>
              setCategory(
                event.target
                  .value as
                  | "All"
                  | Category
              )
            }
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

      </div>

      {loading ? (

        <LoadingState />

      ) : error ? (

        <div className="error-state">

          <div className="error-icon">
            !
          </div>

          <h3>
            Unable to load community
          </h3>

          <p>
            We couldn't load the
            community posts.
          </p>

          <button
            className="retry-button"
            onClick={retryLoading}
          >
            <RefreshCw size={16} />
            Try again
          </button>

        </div>

      ) : filteredPosts.length ===
        0 ? (

        <EmptyState
          title="No posts found"
          message="Try another search term or category."
        />

      ) : (

        <div className="community-grid">

          {filteredPosts.map(
            (post) => (
              <PostCard
                key={post.id}
                post={post}
              />
            )
          )}

        </div>

      )}

    </div>
  );
}