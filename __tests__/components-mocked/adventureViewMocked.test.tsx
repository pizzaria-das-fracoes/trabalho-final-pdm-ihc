import { render, screen } from "@testing-library/react-native";
import { CURRICULUM_UNITS, TRAIL_LESSONS } from "@/model/entities/curriculum";
import { DEFAULT_PROFILE } from "@/model/entities/progress";
import AdventureScreen from "@/view/adventure";
import {
  useAdventureViewModel,
  type AdventureActions,
  type AdventureState
} from "@/viewmodel/useAdventureViewModel";

jest.mock("@/viewmodel/useAdventureViewModel", () => ({
  useAdventureViewModel: jest.fn()
}));

const mockedAdventureVm = jest.mocked(useAdventureViewModel);
const lesson = TRAIL_LESSONS[0];
const unit = CURRICULUM_UNITS[0];
const actions: AdventureActions = {
  handleNavigate: jest.fn(),
  handleToggleSound: jest.fn(),
  handleOpenLesson: jest.fn(),
  handlePlayActiveLesson: jest.fn(),
  handleDismissLockedHint: jest.fn()
};

const makeState = (loading: boolean, error: string | null = null): AdventureState => ({
  profile: { ...DEFAULT_PROFILE, coins: 123 },
  loading,
  error,
  activeRoute: "/adventure",
  level: 1,
  totalStars: 0,
  completedLessonsCount: 0,
  totalLessonsCount: TRAIL_LESSONS.length,
  totalCoursePercent: 0,
  allCompleted: false,
  units: [
    {
      unit,
      masteryPercent: 0,
      completedCount: 0,
      totalCount: 1,
      lessons: [{ lesson, stars: 0, status: "active" }]
    }
  ],
  activeLesson: lesson,
  activeLessonMastered: false,
  lockedHint: null
});

describe("AdventureScreen com ViewModel mockado", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("só mostra a trilha depois de carregar o progresso salvo", async () => {
    const loadingState = makeState(true);
    mockedAdventureVm.mockReturnValue([loadingState, actions]);

    const { rerender } = await render(<AdventureScreen />);

    expect(
      screen.getByRole("progressbar", {
        name: "Carregando o progresso da aventura"
      })
    ).toBeTruthy();
    expect(screen.getByText("Preparando sua aventura...")).toBeTruthy();
    expect(screen.queryByText("123 Q")).toBeNull();
    expect(screen.queryByText("Seu progresso")).toBeNull();
    expect(screen.queryByText(unit.title)).toBeNull();

    mockedAdventureVm.mockReturnValue([makeState(false), actions]);
    await rerender(<AdventureScreen />);

    expect(screen.queryByText("Preparando sua aventura...")).toBeNull();
    expect(screen.queryByText("Trilha da Pizzaria")).toBeNull();
    expect(screen.queryByLabelText("Abrir a trilha da Aventura")).toBeNull();
    expect(screen.getByText("Seu progresso")).toBeTruthy();
    expect(screen.getByLabelText("Fase atual 1")).toBeTruthy();
    expect(screen.getByText(unit.title)).toBeTruthy();
    expect(screen.getByLabelText("123 queijos")).toBeTruthy();

    const loadError = "Falha ao carregar o progresso.";
    mockedAdventureVm.mockReturnValue([makeState(false, loadError), actions]);
    await rerender(<AdventureScreen />);

    expect(screen.getByText(loadError)).toBeTruthy();
    expect(screen.queryByText("Seu progresso")).toBeNull();
    expect(screen.queryByText(unit.title)).toBeNull();
  });
});
