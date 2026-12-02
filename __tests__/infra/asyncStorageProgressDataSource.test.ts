import AsyncStorage from "@react-native-async-storage/async-storage";
import { AsyncStorageProgressDataSource } from "@/infra/datasources/asyncStorageProgressDataSource";
import { DEFAULT_PROFILE } from "@/model/entities/progress";

const PROFILE_KEY = "@fatiamatica/profile-v2";
const ATTEMPTS_KEY = "@fatiamatica/progress-v2";

describe("AsyncStorageProgressDataSource", () => {
  beforeEach(async () => {
    await AsyncStorage.clear();
    jest.restoreAllMocks();
  });

  it("salva e recupera perfil e tentativas", async () => {
    const ds = new AsyncStorageProgressDataSource();
    await ds.saveProfile({ ...DEFAULT_PROFILE, chefName: "Chef" });
    const profile = await ds.getProfile();
    expect(profile.chefName).toBe("Chef");

    await ds.saveAttempt({ questionId: "q", worldId: "pizza", correct: true, answer: "1", timestamp: "1" });
    const attempts = await ds.listAttempts();
    expect(attempts.length).toBe(1);
  });

  it("trata JSON invalido e formato inesperado", async () => {
    const ds = new AsyncStorageProgressDataSource();
    await AsyncStorage.setItem(PROFILE_KEY, "{invalido");
    expect((await ds.getProfile()).chefName).toBe(DEFAULT_PROFILE.chefName);

    await AsyncStorage.setItem(ATTEMPTS_KEY, "{}");
    expect(await ds.listAttempts()).toEqual([]);
  });

  it("usa fallback em memoria quando AsyncStorage falha", async () => {
    const ds = new AsyncStorageProgressDataSource();
    jest.spyOn(AsyncStorage, "getItem").mockRejectedValueOnce(new Error("falha"));
    expect(await ds.listAttempts()).toEqual([]);
    expect((await ds.getProfile()).chefName).toBe(DEFAULT_PROFILE.chefName);
  });

  it("notifica e remove listeners", async () => {
    const ds = new AsyncStorageProgressDataSource();
    const listener = jest.fn();
    const unsubscribe = ds.onProgressChanged(listener);
    await ds.saveProfile(DEFAULT_PROFILE);
    expect(listener).toHaveBeenCalled();
    unsubscribe();
    await ds.saveProfile(DEFAULT_PROFILE);
    expect(listener).toHaveBeenCalledTimes(1);
  });

  it("usa fallback para leitura e gravação, mas informa falha ao apagar", async () => {
    const ds = new AsyncStorageProgressDataSource();
    jest.spyOn(AsyncStorage, "getItem").mockRejectedValue(new Error("x"));
    jest.spyOn(AsyncStorage, "setItem").mockRejectedValue(new Error("x"));
    jest.spyOn(AsyncStorage, "removeItem").mockRejectedValue(new Error("x"));
    expect(await ds.listAttempts()).toEqual([]);
    await expect(ds.saveProfile(DEFAULT_PROFILE)).resolves.toBeUndefined();
    await expect(ds.resetAll()).rejects.toMatchObject({ message: "x" });
  });
});
