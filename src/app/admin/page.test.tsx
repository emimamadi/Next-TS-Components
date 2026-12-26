import { render, screen } from "@testing-library/react";

import AdminPage from "@/app/admin/page";
import * as auth from "@/lib/auth";

jest.mock("@/lib/auth", () => ({
  getSession: jest.fn(),
}));

jest.mock("next/navigation", () => ({
  redirect: jest.fn((url: string) => {
    throw new Error(`REDIRECT:${url}`);
  }),
}));

describe("Admin page", () => {
  it("renders the admin area for admin users", async () => {
    (auth.getSession as jest.Mock).mockResolvedValue({
      id: "user-admin",
      name: "Emad",
      email: "emad",
      role: "admin",
    });

    render(await AdminPage());

    expect(screen.getByRole("heading", { name: "Admin area" })).toBeInTheDocument();
    expect(screen.getByText("Welcome, Emad")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Log out" })).toBeInTheDocument();
  });

  it("redirects non-admin users", async () => {
    (auth.getSession as jest.Mock).mockResolvedValue({
      id: "user-user",
      name: "Regular User",
      email: "user@demo.com",
      role: "user",
    });

    await expect(AdminPage()).rejects.toThrow("REDIRECT:/unauthorized");
  });
});
