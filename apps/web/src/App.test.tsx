import { describe, expect, it } from "vitest";
import { getCountdown } from "./InvitationExperience";

describe("contagem decrescente do convite", () => {
  it("calcula dias, horas, minutos e segundos até ao evento", () => {
    const event = new Date("2027-09-18T15:00:00+01:00").getTime();
    const result = getCountdown(event - (2 * 86_400_000 + 3 * 3_600_000 + 4 * 60_000 + 5_000));
    expect(result).toEqual({ days: 2, hours: 3, minutes: 4, seconds: 5 });
  });

  it("não apresenta valores negativos depois da data do evento", () => {
    const result = getCountdown(new Date("2027-09-19T15:00:00+01:00").getTime());
    expect(result).toEqual({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  });
});
