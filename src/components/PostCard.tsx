import {
  Heart,
  MessageCircle,
  Bookmark,
  ArrowUpRight,
} from "lucide-react";

import { useState } from "react";

import type { CommunityPost } from "../types";

import { Link } from "react-router-dom";

interface Props {
  post: CommunityPost;
}

export default function PostCard({
  post,
}: Props) {
  const [liked, setLiked] =
    useState(false);

  const [saved, setSaved] =
    useState(false);

  const [likes, setLikes] =
    useState(post.likes);

  const toggleLike = () => {
    setLiked(!liked);

    setLikes((current) =>
      liked
        ? current - 1
        : current + 1
    );
  };

  return (
    <article className="post-card">
      <div className="post-header">
        <img
          src={post.userAvatar}
          alt={post.userName}
          className="avatar"
        />

        <div>
          <strong>
            {post.userName}
          </strong>

          <span>
            {post.category}
          </span>
        </div>
      </div>

      <img
        src={post.image}
        alt={post.productTitle}
        className="post-image"
        loading="lazy"
        onError={(event) => {
          event.currentTarget.src =
            "https://placehold.co/900x600?text=No+Image";
        }}
      />

      <div className="post-content">
        <h3>
          {post.productTitle}
        </h3>

        <p>
          {post.caption}
        </p>

        <div className="post-actions">
          <button
            onClick={toggleLike}
            className={
              liked
                ? "post-action active"
                : "post-action"
            }
          >
            <Heart
              size={19}
              fill={
                liked
                  ? "currentColor"
                  : "none"
              }
            />
            {likes}
          </button>

          <button className="post-action">
            <MessageCircle size={19} />
            {post.comments}
          </button>

          <button
            onClick={() =>
              setSaved(!saved)
            }
            className={
              saved
                ? "post-action active"
                : "post-action"
            }
          >
            <Bookmark
              size={19}
              fill={
                saved
                  ? "currentColor"
                  : "none"
              }
            />
            Save
          </button>

          <Link
            to={`/community/${post.id}`}
            className="post-action details"
          >
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </div>
    </article>
  );
}