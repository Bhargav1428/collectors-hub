import {
  ArrowLeft,
  Heart,
  MessageCircle,
  Bookmark,
} from "lucide-react";

import {
  Link,
  useParams,
} from "react-router-dom";

import { posts } from "../data/posts";

export default function PostDetails() {
  const { id } = useParams();

  const post = posts.find(
    (item) =>
      item.id === Number(id)
  );

  if (!post) {
    return (
      <div className="page">
        <h1>Post not found</h1>

        <Link
          to="/community"
          className="back-link"
        >
          <ArrowLeft size={18} />
          Back to Community
        </Link>
      </div>
    );
  }

  return (
    <div className="page">
      <Link
        to="/community"
        className="back-link"
      >
        <ArrowLeft size={18} />
        Back to Community
      </Link>

      <article className="post-detail">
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
          className="post-detail-image"
        />

        <div className="post-detail-content">
          <h1>
            {post.productTitle}
          </h1>

          <p>
            {post.caption}
          </p>

          <div className="post-detail-stats">
            <span>
              <Heart size={19} />
              {post.likes} Likes
            </span>

            <span>
              <MessageCircle
                size={19}
              />
              {post.comments} Comments
            </span>

            <span>
              <Bookmark size={19} />
              Save
            </span>
          </div>
        </div>
      </article>
    </div>
  );
}