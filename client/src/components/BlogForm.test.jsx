import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import BlogForm from "./BlogForm";
import useBlogs from "../hooks/useBlogs";
import useCurrentUser from "../hooks/useCurrentUser";

vi.mock("../hooks/useBlogs");
vi.mock("../hooks/useCurrentUser");

test("the event handler that creates a new blog gets all correct input", async () => {
  const createBlog = vi.fn();

  useBlogs.mockReturnValue({ createBlog });
  useCurrentUser.mockReturnValue({
    currentUser: { name: "test user" },
  });

  const user = userEvent.setup();

  render(<BlogForm />);

  const title = screen.getByLabelText("title:");
  const author = screen.getByLabelText("author:");
  const url = screen.getByLabelText("url:");

  await user.type(title, "test title");
  await user.type(author, "test author");
  await user.type(url, "https://testing.com");

  await user.click(screen.getByRole("button", { name: "create" }));

  expect(createBlog).toHaveBeenCalledTimes(1);
  expect(createBlog).toHaveBeenCalledWith({
    title: "test title",
    author: "test author",
    url: "https://testing.com",
  });
});
