const CustomerReviews = ({ reviewerName, rating, comment }) => {
  return (
    <div className="bg-orange-500 p-5 rounded-lg text-gray-200">
      <h1>
        Name: <span>{reviewerName}</span>
      </h1>
      <h2>
        Rating: <span>{rating}</span>
      </h2>
      <p>
        Comment: <span>{comment}</span>
      </p>
    </div>
  );
};

export default CustomerReviews;
