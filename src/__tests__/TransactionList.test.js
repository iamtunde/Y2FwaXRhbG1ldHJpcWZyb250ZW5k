import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import api from "../api";
import TransactionList from "../components/TransactionList";

// Mock the API module
jest.mock("../api", () => ({
  get: jest.fn(),
}));

describe("TransactionList Component", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("renders transaction summary and table rows", async () => {
    api.get.mockResolvedValue({
      data: {
        data: [
          {
            id: 1,
            wallet_id: 101,
            type: "credit",
            amount: 1000,
            reference: "TRX1",
            created_at: "2025-11-22T12:00:00Z",
          },
          {
            id: 2,
            wallet_id: 102,
            type: "debit",
            amount: 500,
            reference: "TRX2",
            created_at: "2025-11-22T13:00:00Z",
          },
        ],
        meta: { total: 2, page: 1, per_page: 10 },
        summary: { total_in: 1000, total_out: 500 },
      },
    });

    render(<TransactionList />);

    // Wait for async data
    await waitFor(() => screen.getByText("TRX1"));

    // Check table rows
    expect(screen.getByText("TRX1")).toBeInTheDocument();
    expect(screen.getByText("TRX2")).toBeInTheDocument();
  });

  it("filters by type and updates rows", async () => {
    api.get.mockResolvedValue({
      data: {
        data: [
          {
            id: 1,
            wallet_id: 101,
            type: "credit",
            amount: 1000,
            reference: "TRX1",
            created_at: "2025-11-22T12:00:00Z",
          },
        ],
        meta: { total: 1, page: 1, per_page: 10 },
        summary: { total_in: 1000, total_out: 0 },
      },
    });

    render(<TransactionList />);

    // Select 'Credit' in type filter
    fireEvent.change(screen.getByRole("combobox"), {
      target: { value: "credit" },
    });

    // Click Search
    fireEvent.click(screen.getByText("Search"));

    await waitFor(() => screen.getByText("TRX1"));

    // Only one row should exist
    expect(screen.getByText("TRX1")).toBeInTheDocument();
    expect(screen.queryByText("TRX2")).not.toBeInTheDocument();
  });

  it("renders new row when a transaction is submitted", async () => {
    api.get.mockResolvedValueOnce({
      data: {
        data: [],
        meta: { total: 0, page: 1, per_page: 10 },
        summary: { total_in: 0, total_out: 0 },
      },
    });

    render(<TransactionList />);

    // Initially empty
    await waitFor(() => screen.getByText("No transactions found."));

    // Mock API to return new transaction
    api.get.mockResolvedValueOnce({
      data: {
        data: [
          {
            id: 3,
            wallet_id: 103,
            type: "credit",
            amount: 200,
            reference: "TRX3",
            created_at: "2025-11-22T14:00:00Z",
          },
        ],
        meta: { total: 1, page: 1, per_page: 10 },
        summary: { total_in: 200, total_out: 0 },
      },
    });

    // Simulate search to refresh
    fireEvent.click(screen.getByText("Search"));

    await waitFor(() => screen.getByText("TRX3"));

    expect(screen.getByText("TRX3")).toBeInTheDocument();
  });
});
