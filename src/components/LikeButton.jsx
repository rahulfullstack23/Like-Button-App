import React, { useState } from "react";

const LikeButton = () => {
  // store like status
  const [liked, setLiked] = useState(false);

  // store total likes
  const [likes, setLikes] = useState(0);

  // function runs when button is clicked
  const handleLike = () => {
    if (liked) {
      setLiked(false);
      setLikes(likes - 1);
    } else {
      setLiked(true);
      setLikes(likes + 1);
    }
  };

  return (
    <div className="container">
      <h2>❤️ Like Button App</h2>
      <h2>total Likes : {likes}</h2>
      <button className={liked ? "liked" : ""} onClick={handleLike}>
        {liked ? "❤️ Liked" : "🤍 Like"}
      </button>
      <p>
        {liked
          ? "Thanks for liking this post!"
          : "Click the button if you like this post."}
      </p>
    </div>
  );
};

export default LikeButton;
