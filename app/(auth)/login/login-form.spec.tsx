import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import LoginForm from "./login-form";
import "@testing-library/jest-dom";
import { handleSubmit } from "./actions";
import { get } from "http";

jest.mock("./actions", () => ({
  handleSubmit: jest.fn(),
}));

const mockHandleSubmit = handleSubmit as jest.MockedFunction<
  typeof handleSubmit
>;

//============= MOCKS for API with  fetch=================
global.fetch = jest.fn(() =>
  Promise.resolve({
    json: () =>
      Promise.resolve({
        success: false,
      }),
  })
) as jest.Mock;

const mockFetch = global.fetch as jest.MockedFunction<typeof global.fetch>;

//============= MOCKS for API with axios=================
jest.mock("../../axios/axios", () => ({
  post: jest.fn(() => Promise.resolve({ data: { success: false } })),
}));

describe("LoginForm", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    // mockHandleSubmit.mockResolvedValue({ data: { accessToken: "mockAccessToken" } });
    render(<LoginForm />);
  });

  it("should render correctly", () => {
    // render(<LoginForm />);
    const button = screen.getByRole("button", { name: /login/i });
    expect(button).toBeInTheDocument();
  });

  it("should submit the form with correct data", async () => {
    // mockHandleSubmit.mockResolvedValue({ success: true } as any);
    // mockFetch.mockResolvedValue({
    //   json: () =>
    //     Promise.resolve({
    //       success: true,
    //     }),
    // } as any);

    const usernameInput = screen.getByPlaceholderText("Username");
    const passwordInput = screen.getByPlaceholderText("Password");
    const button = screen.getByRole("button", { name: /login/i });

    fireEvent.change(usernameInput, { target: { value: "testuser" } });
    fireEvent.change(passwordInput, { target: { value: "password123" } });
    fireEvent.click(button);

    // await waitFor(() => {
    //   expect(mockHandleSubmit).toHaveBeenCalled();
    //   expect(mockHandleSubmit).toHaveBeenCalledTimes(1);
    // });
    await waitFor(() => {
      const error = screen.queryByTestId("login-error");
      expect(error).not.toBeInTheDocument();
    });
  });
});
