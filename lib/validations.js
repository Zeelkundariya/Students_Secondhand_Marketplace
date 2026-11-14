/**
 * CampusMart Form and API Validations
 */

export const CATEGORIES = ["Books", "Electronics", "Furniture", "Stationery", "Other"];
export const CONDITIONS = ["New", "Like New", "Good", "Fair"];
export const LISTING_TYPES = ["For Sale", "Free", "Exchange"];

export function validateProductForm(data) {
  const errors = {};

  if (!data.name || !data.name.trim()) {
    errors.name = "Product title is required";
  } else if (data.name.trim().length < 3) {
    errors.name = "Title must be at least 3 characters";
  } else if (data.name.trim().length > 100) {
    errors.name = "Title cannot exceed 100 characters";
  }

  if (!data.description || !data.description.trim()) {
    errors.description = "Product description is required";
  } else if (data.description.trim().length < 10) {
    errors.description = "Description should be at least 10 characters";
  }

  if (data.listingType !== "Free") {
    if (data.price === undefined || data.price === "" || isNaN(Number(data.price))) {
      errors.price = "Valid price in ₹ is required";
    } else if (Number(data.price) < 0) {
      errors.price = "Price cannot be negative";
    }
  }

  if (data.originalPrice && (isNaN(Number(data.originalPrice)) || Number(data.originalPrice) < 0)) {
    errors.originalPrice = "Original price cannot be negative";
  }

  if (!data.category || !CATEGORIES.includes(data.category)) {
    errors.category = "Please select a valid category";
  }

  if (!data.condition || !CONDITIONS.includes(data.condition)) {
    errors.condition = "Please select product condition";
  }

  if (!data.sellerName || !data.sellerName.trim()) {
    errors.sellerName = "Seller name is required";
  }

  if (!data.sellerEmail || !data.sellerEmail.trim()) {
    errors.sellerEmail = "Seller email is required";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.sellerEmail.trim())) {
    errors.sellerEmail = "Please enter a valid email address";
  }

  if (!data.location || !data.location.trim()) {
    errors.location = "Campus pickup location is required";
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateEnquiryForm(data) {
  const errors = {};

  if (!data.buyerName || !data.buyerName.trim()) {
    errors.buyerName = "Your name is required";
  }

  if (!data.buyerEmail || !data.buyerEmail.trim()) {
    errors.buyerEmail = "Your email is required";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.buyerEmail.trim())) {
    errors.buyerEmail = "Please enter a valid email address";
  }

  if (!data.message || !data.message.trim()) {
    errors.message = "Message cannot be empty";
  } else if (data.message.trim().length < 5) {
    errors.message = "Message is too short";
  }

  if (data.offerPrice !== undefined && data.offerPrice !== "" && Number(data.offerPrice) < 0) {
    errors.offerPrice = "Offer price cannot be negative";
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
