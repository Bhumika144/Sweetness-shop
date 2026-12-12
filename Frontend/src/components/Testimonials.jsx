
import { Star, Quote } from "lucide-react";
import "../styles/Testimonials.css";

const reviews = [
  {
    name: "Aarohi Sharma",
    occasion: "Birthday Celebration",
    review:
      "The cake was absolutely beautiful and tasted even better! Everyone loved it. Definitely ordering again.",
  },
  {
    name: "Riya Mehta",
    occasion: "Anniversary Celebration",
    review:
      "Such a lovely experience. The cake was fresh, beautifully presented and delivered with care.",
  },
  {
    name: "Ananya Patel",
    occasion: "Special Celebration",
    review:
      "From the presentation to the flavour, everything was perfect. It made our celebration extra special.",
  },
];

function Testimonials() {
  return (
    <section className="testimonials-section">
      <div className="testimonials-heading">
        <p>LOVE FROM OUR CUSTOMERS</p>
        <h2>Sweet words, sweeter memories.</h2>
        <span>We're grateful to be part of your special moments.</span>
      </div>

      <div className="testimonials-grid">
        {reviews.map((review, index) => (
          <div className="testimonial-card" key={index}>
            <Quote className="quote-icon" size={30} />

            <div className="review-stars">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} size={15} fill="currentColor" />
              ))}
            </div>

            <p className="review-text">"{review.review}"</p>

            <div className="review-customer">
              <div className="customer-avatar">
                {review.name.charAt(0)}
              </div>

              <div>
                <h3>{review.name}</h3>
                <span>{review.occasion}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;
