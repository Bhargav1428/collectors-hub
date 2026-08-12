import {
  ArrowLeft,
  Heart,
  ShoppingBag,
  MapPin,
} from "lucide-react";

import {
  Link,
  useParams,
} from "react-router-dom";

import { products } from "../data/products";

import {
  useCollection,
} from "../context/CollectionContext";

import {
  useToast,
} from "../context/ToastContext";

export default function ProductDetails() {
  const { id } = useParams();

  const product =
    products.find(
      (item) =>
        item.id === Number(id)
    );

  const {
    addToCollection,
    isInCollection,
  } = useCollection();

  const {
    showToast,
  } = useToast();

  if (!product) {
    return (
      <div className="page">

        <h1>
          Product not found
        </h1>

        <Link
          to="/marketplace"
          className="back-link"
        >
          <ArrowLeft size={18} />

          Back to Marketplace
        </Link>

      </div>
    );
  }

  const handleAdd = (
    collection:
      | "Owned"
      | "Wishlist"
  ) => {

    const added =
      addToCollection(
        product,
        collection
      );

    if (added) {
      showToast(
        `Added to ${collection}`,
        "success"
      );
    } else {
      showToast(
        `This item is already in ${collection}`,
        "info"
      );
    }
  };

  return (
    <div className="page">

      <Link
        to="/marketplace"
        className="back-link"
      >
        <ArrowLeft size={18} />

        Back to Marketplace
      </Link>

      <div className="details-layout">

        <div className="details-image">

          <img
            src={product.image}
            alt={product.title}
            onError={(event) => {
              event.currentTarget.src =
                "https://placehold.co/1000x800?text=No+Image";
            }}
          />

        </div>

        <div className="details-info">

          <span className="category">
            {product.category}
          </span>

          <h1>
            {product.title}
          </h1>

          <div className="details-price">
            ₹
            {product.price.toLocaleString(
              "en-IN"
            )}
          </div>

          <div className="details-meta">

            <span>
              Condition:
              <strong>
                {product.condition}
              </strong>
            </span>

            <span>
              Seller:
              <strong>
                {product.seller}
              </strong>
            </span>

            <span>
              <MapPin size={16} />

              {product.location}
            </span>

          </div>

          <p className="details-description">
            {product.description}
          </p>

          <div className="details-actions">

            <button
              className="primary-button"
              onClick={() =>
                handleAdd("Owned")
              }
            >
              <ShoppingBag size={19} />

              {isInCollection(
                product.id,
                "Owned"
              )
                ? "Already Owned"
                : "Add to Collection"}
            </button>

            <button
              className="secondary-button"
              onClick={() =>
                handleAdd(
                  "Wishlist"
                )
              }
            >
              <Heart size={19} />

              {isInCollection(
                product.id,
                "Wishlist"
              )
                ? "In Wishlist"
                : "Add to Wishlist"}
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}