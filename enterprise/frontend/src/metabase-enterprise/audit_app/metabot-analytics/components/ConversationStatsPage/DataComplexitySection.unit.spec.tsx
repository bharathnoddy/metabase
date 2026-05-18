import fetchMock from "fetch-mock";

import { mockSettings } from "__support__/settings";
import { renderWithProviders, screen } from "__support__/ui";
import type { TokenFeatures } from "metabase-types/api";
import { createMockTokenFeatures } from "metabase-types/api/mocks";

import type {
  DataComplexityRating,
  DataComplexityScoresResponse,
} from "../../types";

import { DataComplexitySection } from "./ConversationStatsPage";

const mockComponentScore = (
  measurement: number,
  score: number,
  rating: DataComplexityRating = "low",
  rating_label = "Low complexity",
) => ({ measurement, rating, rating_label, score });

const mockScores: DataComplexityScoresResponse = {
  library: {
    total: 18,
    rating: "low",
    rating_label: "Low complexity",
    components: {
      entity_count: mockComponentScore(1, 10),
      name_collisions: mockComponentScore(0, 0),
      synonym_pairs: mockComponentScore(0, 0),
      field_count: mockComponentScore(8, 8),
      repeated_measures: mockComponentScore(0, 0),
    },
  },
  universe: {
    total: 54,
    rating: "low",
    rating_label: "Low complexity",
    components: {
      entity_count: mockComponentScore(2, 20),
      name_collisions: mockComponentScore(0, 0),
      synonym_pairs: mockComponentScore(0, 0),
      field_count: mockComponentScore(24, 24),
      repeated_measures: mockComponentScore(5, 10),
    },
  },
  metabot: {
    total: 30,
    rating: "low",
    rating_label: "Low complexity",
    components: {
      entity_count: mockComponentScore(1, 10),
      name_collisions: mockComponentScore(0, 0),
      synonym_pairs: mockComponentScore(0, 0),
      field_count: mockComponentScore(20, 20),
      repeated_measures: mockComponentScore(0, 0),
    },
  },
  meta: {
    formula_version: 3,
    synonym_threshold: 0.9,
  },
};

function renderDataComplexitySection(tokenFeatures: Partial<TokenFeatures>) {
  return renderWithProviders(<DataComplexitySection />, {
    storeInitialState: {
      settings: mockSettings({
        "token-features": createMockTokenFeatures(tokenFeatures),
      }),
    },
  });
}

describe("DataComplexitySection", () => {
  it("does not render data complexity or fetch scores without a Data Complexity Score entitlement", () => {
    renderDataComplexitySection({});

    expect(screen.queryByText("Data complexity")).not.toBeInTheDocument();
    expect(
      fetchMock.callHistory.called(
        "path:/api/ee/data-complexity-score/complexity",
      ),
    ).toBe(false);
  });

  it("renders data complexity with the Data Complexity Score entitlement", async () => {
    fetchMock.get("path:/api/ee/data-complexity-score/complexity", mockScores);

    renderDataComplexitySection({ "data-complexity-score": true });

    expect(screen.getByText("Data complexity")).toBeInTheDocument();
    expect(
      await screen.findByText("Curated semantic layer"),
    ).toBeInTheDocument();
  });
});
