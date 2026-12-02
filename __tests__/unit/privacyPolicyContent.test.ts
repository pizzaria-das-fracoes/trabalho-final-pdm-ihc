import { privacyPolicyContent } from "@/model/entities/privacyPolicy";

describe("privacyPolicyContent", () => {
  it("substitui o marcador pela data visível na seção de atualização", () => {
    const updatedSection = privacyPolicyContent.sections.find(
      (section) => section.id === "atualizacao"
    );

    expect(updatedSection?.paragraphs[0]).toContain(privacyPolicyContent.updatedAt);
    expect(updatedSection?.paragraphs[0]).not.toContain("{updatedAt}");
  });
});
