import { describe, expect, it } from "vitest";
import { createDeliveryMilestones, PRODUCTION_READINESS_CLAIM } from "../../src/content/delivery";
import { prototypeManifest } from "../../src/domain";

describe("delivery roadmap manifest parity", () => {
  it("reports manifest-backed milestones as built", () => {
    const milestones = createDeliveryMilestones(prototypeManifest);
    expect(milestones.find(({ id }) => id === "M2")?.status).toBe("Built");
    expect(milestones.find(({ id }) => id === "M3")?.status).toBe("Built");
    expect(milestones.find(({ id }) => id === "M5")?.status).toBe("Built");
    expect(prototypeManifest.built).toContain(PRODUCTION_READINESS_CLAIM);
    expect(milestones.find(({ id }) => id === "M6")?.status).toBe("Built");
  });

  it("cannot keep a built route claim when a required manifest route regresses", () => {
    const changedManifest = {
      ...prototypeManifest,
      routes: prototypeManifest.routes.map(route => route.path === "/model" ? { ...route, status: "scaffold" as const } : route),
    };
    const milestone = createDeliveryMilestones(changedManifest).find(({ id }) => id === "M3");
    expect(milestone?.status).toBe("In progress");
  });

  it("cannot claim M6 built without canonical production readiness evidence", () => {
    const changedManifest = {
      ...prototypeManifest,
      built: prototypeManifest.built.filter(claim => claim !== PRODUCTION_READINESS_CLAIM),
    };
    const milestone = createDeliveryMilestones(changedManifest).find(({ id }) => id === "M6");
    expect(milestone?.status).toBe("In progress");
    expect(milestone?.detail).not.toContain("is READY");
  });
});
