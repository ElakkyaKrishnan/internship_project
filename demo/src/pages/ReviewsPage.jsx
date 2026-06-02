import React, {
  useEffect,
  useState
} from 'react';

import axios from 'axios';

import {
  useParams
} from 'react-router-dom';

const ReviewsPage = () => {

  const { id } = useParams();

  const [reviews, setReviews] =
    useState([]);

  const [showModal, setShowModal] =
    useState(false);

  const [reviewText, setReviewText] =
    useState('');
  const [reviewImage, setReviewImage] =
    useState(null);

  const fetchReviews = () => {

    axios
      .get(
        `http://localhost:5000/reviews/${id}`
      )
      .then((res) => {

        setReviews(res.data);

      });

  };

  useEffect(() => {

    fetchReviews();

  }, [id]);

  const submitReview = async () => {

    const currentUser = JSON.parse(
      localStorage.getItem("currentUser")
    );

    if (!reviewText.trim()) return;

    try {

      const formData = new FormData();

      formData.append(
        'product_id',
        id
      );

      formData.append(
        'user_id',
        currentUser.id
      );

      formData.append(
        'username',
        currentUser.username
      );

      formData.append(
        'review',
        reviewText
      );

      if (reviewImage) {

        formData.append(
          'image',
          reviewImage
        );

      }

      await axios.post(
        'http://localhost:5000/reviews',
        formData
      );

      setShowModal(false);

      setReviewText('');

      setReviewImage(null);

      fetchReviews();

    } catch (err) {

      console.log(err);

    }

  };

  return (

    <div className="min-h-screen bg-slate-100 py-5 px-3">

      <div className="max-w-4xl mx-auto">

        <h1 className="text-4xl font-black mb-5">

          Customer Reviews

        </h1>

        {

          reviews.length === 0

            ? (

              <div
                className="
                bg-white rounded-4xl
                p-5 shadow-sm
              "
              >

                <h3 className="text-2xl font-bold">

                  No reviews yet

                </h3>

                <p className="text-slate-500 mt-2">

                  Be the first person to review this product.

                </p>

              </div>

            )

            : (

              reviews.map((review) => (

                <div
                  key={review.id}
                  className="
                  bg-white rounded-4xl
                  shadow-sm p-5 mb-4
                "
                >

                  <div className="flex items-center justify-between mb-3">

                    <h4 className="font-bold text-lg">

                      {review.username}

                    </h4>

                    <span className="text-sm text-slate-400">

                      {new Date(
                        review.created_at
                      ).toLocaleDateString()}

                    </span>

                  </div>

                  <p className="text-slate-700 leading-relaxed">

                    {review.review}

                  </p>
                  {review.image && (

                    <img
                      src={`http://localhost:5000/${review.image}`}
                      alt="review"
                      className="mt-4 w-40 h-40 object-cover rounded-2xl border"
                    />

                  )}

                </div>

              ))

            )

        }

      </div>

      {/* FLOATING BUTTON */}

      <button
        onClick={() =>
          setShowModal(true)
        }
        className="
          fixed bottom-6 right-6
          bg-black text-white
          px-5 py-3 rounded-full
          shadow-2xl
          hover:scale-105
          transition-all
        "
      >

        + Add Review

      </button>

      {/* MODAL OVERLAY */}

      {

        showModal && (

          <div
            className="
              fixed inset-0
              bg-black/50
              flex items-center
              justify-center
              z-50
              backdrop-blur-sm
            "
          >

            <div
              className="
                bg-white rounded-4xl
                p-6 w-full max-w-lg
                shadow-2xl
                animate-fadeIn
              "
            >

              <h2 className="text-3xl font-bold mb-4">

                Write Review

              </h2>

              <textarea
                value={reviewText}
                onChange={(e) =>
                  setReviewText(
                    e.target.value
                  )
                }
                placeholder="Write your thoughts..."
                className="
                  w-full h-40
                  border rounded-3xl
                  p-4 outline-none
                  resize-none
                "
              />
              <input
                type="file"
                accept="image/*"
                onChange={(e) =>
                  setReviewImage(e.target.files[0])
                }
                className="mt-4"
              />

              <div className="flex justify-end gap-3 mt-4">

                <button
                  onClick={() =>
                    setShowModal(false)
                  }
                  className="
                    px-5 py-2 rounded-full
                    border
                  "
                >

                  Cancel

                </button>

                <button
                  onClick={submitReview}
                  className="
                    bg-black text-white
                    px-5 py-2 rounded-full
                  "
                >

                  Add Review

                </button>

              </div>

            </div>

          </div>

        )

      }

    </div>

  );

};

export default ReviewsPage;