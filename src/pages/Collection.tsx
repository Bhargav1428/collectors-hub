import {
  Search,
  Trash2,
  Grid3X3,
  List,
} from "lucide-react";

import {
  useMemo,
  useState,
} from "react";

import {
  useCollection,
} from "../context/CollectionContext";

import EmptyState from "../components/EmptyState";

import type {
  CollectionType,
  Category,
} from "../types";

export default function Collection() {
  const {
    items,
    removeFromCollection,
    moveItem,
  } = useCollection();

  const [activeTab, setActiveTab] =
    useState<CollectionType>("Owned");

  const [search, setSearch] =
    useState("");

  const [category, setCategory] =
    useState<"All" | Category>("All");

  const [sort, setSort] =
    useState("newest");

  const [view, setView] =
    useState<"grid" | "list">("grid");

  const tabs: CollectionType[] = [
    "Owned",
    "Wishlist",
    "Selling",
  ];

  const filteredItems = useMemo(() => {
    const result = items.filter((item) => {
      const collectionMatch =
        item.collection === activeTab;

      const searchMatch =
        item.title
          .toLowerCase()
          .includes(search.toLowerCase());

      const categoryMatch =
        category === "All" ||
        item.category === category;

      return (
        collectionMatch &&
        searchMatch &&
        categoryMatch
      );
    });

    return [...result].sort((a, b) => {
      if (sort === "value") {
        return (
          b.estimatedValue -
          a.estimatedValue
        );
      }

      if (sort === "price") {
        return b.price - a.price;
      }

      return (
        new Date(b.dateAdded).getTime() -
        new Date(a.dateAdded).getTime()
      );
    });
  }, [
    items,
    activeTab,
    search,
    category,
    sort,
  ]);

  const totalValue = items.reduce(
    (total, item) =>
      total + item.estimatedValue,
    0
  );

  return (
    <div className="page">

      <div className="collection-header">

        <div>
          <span className="eyebrow">
            YOUR COLLECTION
          </span>

          <h1>
            My Collection
          </h1>

          <p>
            Organize and manage your
            collectibles.
          </p>
        </div>

        <div className="collection-stats">

          <div>
            <strong>
              {items.length}
            </strong>

            <span>
              Total items
            </span>
          </div>

          <div>
            <strong>
              ₹
              {totalValue.toLocaleString(
                "en-IN"
              )}
            </strong>

            <span>
              Estimated value
            </span>
          </div>

        </div>

      </div>

      <div className="collection-tabs">

        {tabs.map((tab) => {

          const count =
            items.filter(
              (item) =>
                item.collection === tab
            ).length;

          return (
            <button
              key={tab}
              className={
                activeTab === tab
                  ? "collection-tab active"
                  : "collection-tab"
              }
              onClick={() =>
                setActiveTab(tab)
              }
            >
              {tab}

              <span>
                {count}
              </span>
            </button>
          );
        })}

      </div>

      <div className="filters">

        <div className="search-box">

          <Search size={19} />

          <input
            type="text"
            placeholder="Search your collection..."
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
                event.target.value as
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

        <div className="filter-control">

          <select
            value={sort}
            onChange={(event) =>
              setSort(
                event.target.value
              )
            }
          >
            <option value="newest">
              Recently Added
            </option>

            <option value="value">
              Highest Value
            </option>

            <option value="price">
              Highest Price
            </option>
          </select>

        </div>

        <div className="view-toggle">

          <button
            className={
              view === "grid"
                ? "view-button active"
                : "view-button"
            }
            onClick={() =>
              setView("grid")
            }
            title="Grid view"
          >
            <Grid3X3 size={18} />
          </button>

          <button
            className={
              view === "list"
                ? "view-button active"
                : "view-button"
            }
            onClick={() =>
              setView("list")
            }
            title="List view"
          >
            <List size={18} />
          </button>

        </div>

      </div>

      {filteredItems.length === 0 ? (

        <EmptyState
          title={`No items in ${activeTab}`}
          message="Items you add to this collection will appear here."
        />

      ) : (

        <div
          className={
            view === "grid"
              ? "collection-grid"
              : "collection-list"
          }
        >

          {filteredItems.map((item) => (

            <article
              className="collection-card"
              key={`${item.id}-${item.collection}`}
            >

              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                onError={(event) => {
                  event.currentTarget.src =
                    "https://placehold.co/800x600?text=No+Image";
                }}
              />

              <div className="collection-card-content">

                <span className="category">
                  {item.category}
                </span>

                <h3>
                  {item.title}
                </h3>

                <p>
                  Added{" "}
                  {new Date(
                    item.dateAdded
                  ).toLocaleDateString()}
                </p>

                <strong>
                  Estimated ₹
                  {item.estimatedValue.toLocaleString(
                    "en-IN"
                  )}
                </strong>

                <div className="collection-actions">

                  <select
                    value={item.collection}
                    onChange={(event) =>
                      moveItem(
                        item.id,
                        event.target
                          .value as CollectionType
                      )
                    }
                  >
                    <option value="Owned">
                      Owned
                    </option>

                    <option value="Wishlist">
                      Wishlist
                    </option>

                    <option value="Selling">
                      Selling
                    </option>
                  </select>

                  <button
                    className="delete-button"
                    onClick={() =>
                      removeFromCollection(
                        item.id
                      )
                    }
                    title="Remove item"
                  >
                    <Trash2 size={17} />
                  </button>

                </div>

              </div>

            </article>

          ))}

        </div>

      )}

    </div>
  );
}