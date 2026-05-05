import { useState } from "react";
import CommentsForm from "./CommentsForm";

const Comments = () => {
  const [comments, setCommnents] = useState([
    { username: "John", comment: "This is a comment", rating: 5 },
  ]);

  function addNewComment(newComment) {
    setCommnents((prevCommnets) => {
      return [...prevCommnets, newComment];
    });
  }
  return (
    <div className="mt-4 w-full flex-wrap">
      <CommentsForm addNewComment={addNewComment} />
      <h1 className="text-center text-2xl font-bold mb-4">All comments</h1>

      <div className="flex gap-4 flex-wrap justify-center">
        {comments.map((comment, index) => (
          <div
            className="w-[200px] bg-gray-200 p-4 rounded-lg mb-4 flex flex-col items-start gap-2"
            key={index}>
            <h2 className=" text-lg font-bold text-center">
              @{comment.username}
            </h2>
            <p>{comment.comment}</p>
            <p>
              {Array.from({ length: comment.rating }, (_, i) => (
                <span key={i} className="text-yellow-400 text-lg">
                  ★
                </span>
              ))}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Comments;
