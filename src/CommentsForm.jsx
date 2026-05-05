import "./App.css";
import { useFormik } from "formik";

const CommentsForm = ({ addNewComment }) => {
  const validate = (values) => {
    const errors = {};
    if (!values.username) {
      errors.username = "Username is cannot be empty!";
    } else if (values.username.length > 15) {
      errors.username = "Must be 15 characters or less";
    }

    if (!values.comment) {
      errors.comment = "Comment is required";
    } else if (values.comment.length > 100) {
      errors.comment = "Must be 100 characters or less";
    }

    if (!values.rating) {
      errors.rating = "Rating is required";
    } else if (values.rating < 1 || values.rating > 5) {
      errors.rating = "Rating must be between 1 and 5";
    }

    return errors;
  };

  const formik = useFormik({
    initialValues: {
      username: "",
      comment: "",
      rating: 1,
    },
    validate,
    onSubmit: (values, { resetForm }) => {
      addNewComment(values);
      resetForm();
    },
  });

  return (
    <div className="flex h-100 w-full flex-col justify-center items-center">
      <h1>Give a Comment</h1>
      <form onSubmit={formik.handleSubmit} className="flex  items-center gap-4">
        <div className="flex flex-col">
          <input
            type="text"
            placeholder="Enter Username"
            name="username"
            onChange={formik.handleChange}
            value={formik.values.username}
          />
          {formik.errors.username ? (
            <div className="text-red-600">{formik.errors.username}</div>
          ) : null}
        </div>
        <div className="flex flex-col">
          <textarea
            placeholder="Enter Comment"
            name="comment"
            onChange={formik.handleChange}
            value={formik.values.comment}
          />
          {formik.errors.comment ? (
            <div className="text-red-600">{formik.errors.comment}</div>
          ) : null}
        </div>
        <div className="flex flex-col">
          <input
            type="number"
            name="rating"
            min={1}
            max={5}
            onChange={formik.handleChange}
            value={formik.values.rating}
            placeholder="Enter Rating"
          />
          {formik.errors.rating ? (
            <div className="text-red-600">{formik.errors.rating}</div>
          ) : null}
        </div>
        <button type="submit">Add comment</button>
      </form>
    </div>
  );
};

export default CommentsForm;
