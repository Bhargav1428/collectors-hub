import {
  Heart,
  MapPin,
  ShoppingBag,
} from "lucide-react";

import {
  Link,
} from "react-router-dom";

import type { Product } from "../types";

import {
  useCollection,
} from "../context/CollectionContext";

import {
  useToast,
} from "../context/ToastContext";

interface Props {
  product: Product;
}

export default function ProductCard({
  product,
}: Props) {

  const {
    addToCollection,
    isInCollection,
  } = useCollection();

  const {
    showToast,
  } = useToast();

  const wishlist =
    isInCollection(
      product.id,
      "Wishlist"
    );

  const owned =
    isInCollection(
      product.id,
      "Owned"
    );

  const handleWishlist = (
    event: React.MouseEvent
  ) => {

    event.preventDefault();

    const added =
      addToCollection(
        product,
        "Wishlist"
      );

    if (added) {
      showToast(
        "Added to your Wishlist",
        "success"
      );
    } else {
      showToast(
        "This item is already in your Wishlist",
        "info"
      );
    }
  };

  const handleOwned = (
    event: React.MouseEvent
  ) => {

    event.preventDefault();

    const added =
      addToCollection(
        product,
        "Owned"
      );

    if (added) {
      showToast(
        "Added to your collection",
        "success"
      );
    } else {
      showToast(
        "This item is already in your collection",
        "info"
      );
    }
  };

  return (
    <article className="product-card">

      <Link
        to={`/marketplace/${product.id}`}
        className="product-image-wrapper"
      >

        <img
          src={product.image}
          alt={product.title}
          className="product-image"
          loading="lazy"
          onError={(event) => {
            event.currentTarget.src =
              "https://placehold.co/900x700?text=Collectible";
          }}
        />

        <span className="condition-badge">
          {product.condition}
        </span>

      </Link>

      <div className="product-info">

        <span className="category">
          {product.category}
        </span>

        <Link
          to={`/marketplace/${product.id}`}
        >
          <h3>
            {product.title}
          </h3>
        </Link>

        <div className="seller-location">

          <span>
            {product.seller}
          </span>

          <span className="location">
            <MapPin size={13} />

            {product.location}
          </span>

        </div>

        <div className="product-bottom">

          <div className="price-wrapper">

            <span>
              Price
            </span>

            <strong>
              ₹
              {product.price.toLocaleString(
                "en-IN"
              )}
            </strong>

          </div>

          <div className="card-actions">

            <button
              className={
                wishlist
                  ? "icon-button liked"
                  : "icon-button"
              }
              onClick={
                handleWishlist
              }
              aria-label={
                wishlist
                  ? "Remove from wishlist"
                  : "Add to wishlist"
              }
            >

              <Heart
                size={18}
                fill={
                  wishlist
                    ? "currentColor"
                    : "none"
                }
              />

            </button>

            <button
              className={
                owned
                  ? "icon-button owned"
                  : "icon-button"
              }
              onClick={
                handleOwned
              }
              aria-label={
                owned
                  ? "Already in collection"
                  : "Add to collection"
              }
            >

              <ShoppingBag
                size={18}
              />

            </button>

          </div>

        </div>

      </div>

    </article>
  );
}