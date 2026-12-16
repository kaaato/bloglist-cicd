import { render, screen } from "@testing-library/react";
import Blog from "./Blog";
import useBlogs from "../hooks/useBlogs";
import useCurrentUser from "../hooks/useCurrentUser";
import useNotification from "../hooks/useNotification";

vi.mock("../hooks/useBlogs");
vi.mock("../hooks/useCurrentUser");
vi.mock("../hooks/useNotification");
vi.mock("react-router-dom", () => ({
  useNavigate: () => vi.fn(),
  useParams: () => ({ id: "1" }),
}));
vi.mock("./CommentsLayout", () => ({
  default: () => <div>comments</div>,
}));

describe("<Blog />", () => {
  const blog = {
    id: "1",
    title: "test title",
    author: "test author",
    url: "https://testing.com",
    likes: 0,
    user: {
      name: "test user",
    },
  };

  beforeEach(() => {
    useBlogs.mockReturnValue({
      blogs: [blog],
      likeBlog: vi.fn(),
      removeBlog: vi.fn(),
    });
    useNotification.mockReturnValue({
      showMessage: vi.fn(),
    });
  });

  test("displays blog information without like or remove buttons when no user is logged in", () => {
    useCurrentUser.mockReturnValue({ currentUser: null });

    render(<Blog />);

    expect(screen.getByText("test title")).toBeVisible();
    expect(screen.getByText("by test author")).toBeVisible();
    expect(screen.getByText("0 likes")).toBeVisible();

    expect(screen.queryByRole("button", { name: "like" })).toBeNull();
    expect(screen.queryByRole("button", { name: "Delete blog" })).toBeNull();
  });

  test("displays like button but not delete button when another user is logged in", () => {
    useCurrentUser.mockReturnValue({
      currentUser: { name: "another user" },
    });

    render(<Blog />);

    expect(screen.getByRole("button", { name: "like" })).toBeVisible();
    expect(screen.queryByRole("button", { name: "Delete blog" })).toBeNull();
  });

  test("displays both buttons when the blog creator is logged in", () => {
    useCurrentUser.mockReturnValue({
      currentUser: { name: "test user" },
    });

    render(<Blog />);

    expect(screen.getByRole("button", { name: "like" })).toBeVisible();
    expect(screen.getByRole("button", { name: "Delete blog" })).toBeVisible();
  });
});
