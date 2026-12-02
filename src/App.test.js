import { render, screen, fireEvent } from "@testing-library/react";
import App from "./App";

// jsdom (the fake browser used by tests) has no photo URLs, so fake them
beforeAll(() => {
  global.URL.createObjectURL = () => "blob:fake-photo";
  global.URL.revokeObjectURL = () => {};
});

const photo = new File(["x"], "me.png", { type: "image/png" });

function fillValidForm() {
  fireEvent.change(screen.getByLabelText("Full name"), { target: { value: "Dipika Aryal" } });
  fireEvent.change(screen.getByLabelText("Student ID"), { target: { value: "2024123456" } });
  fireEvent.change(screen.getByLabelText("Major"), { target: { value: "Computer Engineering" } });
  fireEvent.click(screen.getByLabelText("Year 2"));
  fireEvent.change(screen.getByLabelText("Bio"), { target: { value: "I enjoy paintings and SQL." } });
  fireEvent.change(document.getElementById("photo"), { target: { files: [photo] } });
}

test("shows every required error when saving an empty form", () => {
  render(<App />);
  fireEvent.click(screen.getByRole("button", { name: "Save profile" }));

  expect(screen.getByText("Please enter your name.")).toBeInTheDocument();
  expect(screen.getByText("Please enter your student ID.")).toBeInTheDocument();
  expect(screen.getByText("Please choose your major.")).toBeInTheDocument();
  expect(screen.getByText("Please choose your year.")).toBeInTheDocument();
  expect(screen.getByText("Please write a short bio.")).toBeInTheDocument();
  expect(screen.getByText("Please choose a profile photo.")).toBeInTheDocument();
  expect(screen.getByText("Your card will appear here after you save.")).toBeInTheDocument();
});

test("student ID must be exactly 10 digits, and letters are ignored", () => {
  render(<App />);
  const id = screen.getByLabelText("Student ID");

  fireEvent.change(id, { target: { value: "12ab345" } });
  expect(id.value).toBe("12345");
  fireEvent.blur(id);
  expect(screen.getByText("Student ID must be exactly 10 digits.")).toBeInTheDocument();

  fireEvent.change(id, { target: { value: "2024123456" } });
  expect(screen.queryByText("Student ID must be exactly 10 digits.")).not.toBeInTheDocument();
});

test("bio counter updates live and 200+ characters is an error", () => {
  render(<App />);
  const bio = screen.getByLabelText("Bio");

  fireEvent.change(bio, { target: { value: "Hello" } });
  expect(screen.getByText("5 / 200")).toBeInTheDocument();

  fireEvent.change(bio, { target: { value: "a".repeat(200) } });
  fireEvent.blur(bio);
  expect(screen.getByText("200 / 200")).toHaveClass("over");
  expect(screen.getByText("Your bio must be under 200 characters.")).toBeInTheDocument();
});

test("skills can be added with Enter and removed", () => {
  render(<App />);
  const skills = screen.getByLabelText(/Skills/);

  fireEvent.change(skills, { target: { value: "React" } });
  fireEvent.keyDown(skills, { key: "Enter" });
  fireEvent.change(skills, { target: { value: "react" } });
  fireEvent.keyDown(skills, { key: "Enter" });

  expect(screen.getByText('"react" is already added.')).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Remove React" }));
  expect(screen.queryByRole("button", { name: "Remove React" })).not.toBeInTheDocument();
});

test("a valid form shows the Profile Preview card", () => {
  render(<App />);
  fillValidForm();
  fireEvent.change(screen.getByLabelText(/Skills/), { target: { value: "SQL" } });
  fireEvent.keyDown(screen.getByLabelText(/Skills/), { key: "Enter" });
  fireEvent.click(screen.getByRole("button", { name: "Save profile" }));

  const card = screen.getByRole("article");
  expect(card).toHaveTextContent("Dipika Aryal");
  expect(card).toHaveTextContent("Computer Engineering");
  expect(card).toHaveTextContent("2024123456");
  expect(card).toHaveTextContent("SQL");
  expect(screen.getByAltText("Dipika Aryal")).toHaveAttribute("src", "blob:fake-photo");
});

describe("Practice & Challenges tab", () => {
  function openPractice() {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Practice & Challenges" }));
  }

  test("Exercise 1 locks the textarea at 200 characters", () => {
    openPractice();
    const bio = screen.getByLabelText("Your bio");
    fireEvent.change(bio, { target: { value: "x".repeat(250) } });
    expect(bio.value.length).toBe(200);
    expect(bio).toBeDisabled();
  });

  test("Exercise 2 validates, thanks the user and resets", () => {
    openPractice();
    fireEvent.click(screen.getByRole("button", { name: "Send" }));
    expect(screen.getByText("Name is required.")).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText("Name", { selector: "#ex2-name" }), { target: { value: "Dipika" } });
    fireEvent.change(screen.getByLabelText("Email", { selector: "#ex2-email" }), { target: { value: "d@gachon.ac.kr" } });
    fireEvent.change(screen.getByLabelText("Message"), { target: { value: "Hi" } });
    fireEvent.click(screen.getByRole("button", { name: "Send" }));
    expect(screen.getByText("Thank you, Dipika! I'll be in touch.")).toBeInTheDocument();
    expect(screen.getByLabelText("Name", { selector: "#ex2-name" }).value).toBe("");
  });

  test("Exercise 3 warns after more than 3 skills", () => {
    openPractice();
    ["HTML", "CSS", "React", "SQL"].forEach((s) => fireEvent.click(screen.getAllByLabelText(s)[0]));
    expect(screen.getByText("Please select at most 3 skills.")).toBeInTheDocument();
  });

  test("Feedback form keeps Submit disabled until required fields are filled", () => {
    openPractice();
    const submit = screen.getByRole("button", { name: "Submit feedback" });
    expect(submit).toBeDisabled();
    fireEvent.change(screen.getByLabelText("Student name"), { target: { value: "Dipika" } });
    fireEvent.change(screen.getByLabelText("Student ID (8 digits)"), { target: { value: "1234" } });
    fireEvent.click(screen.getByLabelText("5 stars"));
    fireEvent.click(submit);
    expect(screen.getByText("Student ID must be exactly 8 digits.")).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText("Student ID (8 digits)"), { target: { value: "20241234" } });
    fireEvent.click(submit);
    expect(screen.getByText("Thank you, Dipika! Your feedback was sent.")).toBeInTheDocument();
  });

  test("Wizard: Next stays disabled until the step is valid, Previous keeps data", () => {
    openPractice();
    const next = () => screen.getByRole("button", { name: "Next" });
    expect(screen.getByText("Step 1 of 3")).toBeInTheDocument();
    expect(next()).toBeDisabled();
    fireEvent.change(screen.getByLabelText("Name", { selector: "#rw-name" }), { target: { value: "Dipika" } });
    fireEvent.change(screen.getByLabelText("Email", { selector: "#rw-email" }), { target: { value: "d@gachon.ac.kr" } });
    fireEvent.click(next());
    expect(screen.getByText("Step 2 of 3")).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText("Username"), { target: { value: "dip ika" } });
    fireEvent.change(screen.getByLabelText("Password"), { target: { value: "secret123" } });
    fireEvent.change(screen.getByLabelText("Confirm password"), { target: { value: "secret123" } });
    expect(next()).toBeDisabled();
    fireEvent.change(screen.getByLabelText("Username"), { target: { value: "dipika" } });
    fireEvent.click(next());
    expect(screen.getByText("Step 3 of 3")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Previous" }));
    fireEvent.click(screen.getByRole("button", { name: "Previous" }));
    expect(screen.getByLabelText("Name", { selector: "#rw-name" }).value).toBe("Dipika");
  });
});
