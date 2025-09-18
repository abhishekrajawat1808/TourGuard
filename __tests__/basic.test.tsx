import { describe, it, expect } from "vitest";
import { render } from "@testing-library/react";
import Hero from "@/app/(components)/hero";

describe("Hero", () => {
  it("renders headline and buttons with aria labels", () => {
    const { getByText, getByLabelText } = render(<Hero /> as any);
    expect(getByText(/TourGuard/i)).toBeTruthy();
    expect(getByLabelText(/Try the simulation/i)).toBeTruthy();
    expect(getByLabelText(/View admin dashboard/i)).toBeTruthy();
  });
});


