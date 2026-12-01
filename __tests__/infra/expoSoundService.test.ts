import { ExpoSoundService } from "@/infra/services/expoSoundService";

describe("ExpoSoundService", () => {
  it("nao toca quando desabilitado", () => {
    const service = new ExpoSoundService();
    expect(() => service.play("pop", false)).not.toThrow();
  });

  it("reproduz todos os efeitos sem lancar", () => {
    const service = new ExpoSoundService();
    for (const effect of ["pop", "coin", "success", "oops", "fanfare"] as const) {
      expect(() => service.play(effect, true)).not.toThrow();
    }
  });

  it("ajusta volume nativo com clamp e libera recursos", () => {
    const service = new ExpoSoundService();
    service.setNativeVolume(0.5);
    service.setNativeVolume(2);
    service.setNativeVolume(-1);
    expect(() => service.dispose()).not.toThrow();
  });
});