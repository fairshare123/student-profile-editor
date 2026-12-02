// All the form rules live here, so the form and the tests use the same checks.

export const BIO_LIMIT = 200; // the bio must be UNDER this many characters

export const MAJORS = [
  "Computer Engineering",
  "Software",
  "Artificial Intelligence",
  "Electronic Engineering",
  "Industrial Engineering",
  "Business Administration",
];

export function validate(values) {
  const errors = {};

  if (!values.name.trim()) {
    errors.name = "Please enter your name.";
  }

  if (!values.studentId) {
    errors.studentId = "Please enter your student ID.";
  } else if (!/^\d{10}$/.test(values.studentId)) {
    errors.studentId = "Student ID must be exactly 10 digits.";
  }

  if (!values.major) {
    errors.major = "Please choose your major.";
  }

  if (!values.year) {
    errors.year = "Please choose your year.";
  }

  if (!values.bio.trim()) {
    errors.bio = "Please write a short bio.";
  } else if (values.bio.length >= BIO_LIMIT) {
    errors.bio = `Your bio must be under ${BIO_LIMIT} characters.`;
  }

  if (!values.photo) {
    errors.photo = "Please choose a profile photo.";
  } else if (!values.photo.type.startsWith("image/")) {
    errors.photo = "The photo must be an image file (JPG, PNG…).";
  }

  return errors;
}
