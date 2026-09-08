import { describe, expect, it } from "vitest";
import { createDeliveryMilestones } from "../../src/content/delivery";
import { prototypeManifest } from "../../src/domain";

describe("delivery roadmap manifest parity", () => {
  it("reports M2 and M3 as built when every claimed route is built", () => {
    const milestones = createDeliveryMilestones(prototypeManifest);
    expect(milestones.find(({ id }) => id === "M2")?.status).toBe("Built");
    expect(milestones.find(({ id }) => id === "M3")?.status).toBe("Built");
    expect(milestones.find(({ id }) => id === "M5")?.status).toBe("Built");
    expect(milestones.find(({ id }) => id === "M6")?.status).toBe("Deferred");
  });

  it("cannot keep a built claim when a required manifest route regresses", () => {
    const changedManifest = {
      ...prototypeManifest,
      routes: prototypeManifest.routes.map(route => route.path === "/model" ? { ...route, status: "scaffold" as const } : route),
    };
    const milestone = createDeliveryMilestones(changedManifest).find(({ id }) => id === "M3");
    expect(milestone?.status).toBe("In progress");
  });
});
