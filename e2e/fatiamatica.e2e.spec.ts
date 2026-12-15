import { expect, test, type Page } from "@playwright/test";

test.describe("FatiaMática — Fluxos E2E Web", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
    await page.evaluate(() => {
      window.localStorage.clear();
    });
  });

  test("Fluxo 1: Boas-vindas, entrada na Aventura, nome persistido e alternância de som", async ({
    page
  }) => {
    await completeOnboarding(page, "Chef Maya");
    await expect(page.getByText(/Olá Chef Maya!/)).toBeVisible();
    await expect(page.getByRole("tab")).toHaveText(["Aventura", "Arcade", "Perfil"]);
    await page.getByRole("tab", { name: "Arcade" }).click();
    await expect(page).toHaveURL(/\/arcade$/);

    await page.getByRole("tab", { name: "Perfil" }).click();
    await page.getByRole("button", { name: "Configurações" }).click();
    await page.getByRole("button", { name: "Desligar sons do jogo" }).click();
    await expect(page.getByRole("button", { name: "Ligar sons do jogo" })).toBeVisible();

    await page.reload();
    await expect(page.getByRole("button", { name: "Ligar sons do jogo" })).toBeVisible();
    await page.goto("/home");
    await expect(page).toHaveURL(/\/adventure$/);
    await expect(page.getByText(/Olá Chef Maya!/)).toBeVisible();
  });

  test("Fluxo 2: Oficina do Chef — acessório bloqueado e títulos por nível", async ({
    page
  }) => {
    await page.goto("/shop");
    await expect(page.getByText("Cofre")).toBeVisible();
    await expect(page.getByLabel("30 queijos").first()).toBeVisible();

    for (const price of ["160 Q", "290 Q", "550 Q"]) {
      const lockedHatBtn = page.getByRole("button", {
        name: price,
        exact: true
      });
      await expect(lockedHatBtn).toBeVisible();
      await expect(lockedHatBtn).toBeDisabled();
    }

    await page.getByRole("tab", { name: "Títulos" }).click();
    await expect(page.getByText("Nível 6", { exact: true })).toBeVisible();
    await expect(page.getByRole("button", { name: "25 Q" })).toHaveCount(0);
    await page.getByRole("tab", { name: "Aventura" }).click();
    await expect(page.getByText("Seu progresso")).toBeVisible();
  });

  test("Fluxo 3: Monte a Pizza — erro, correção e conclusão dos quatro pedidos", async ({ page }) => {
    await page.goto("/pizza");
    await completePizzaSession(page, true);
  });

  test("Fluxo 4: Duelo de Pizzas — comparação, erro e conclusão", async ({ page }) => {
    await page.goto("/compare");

    await expect(page.getByText(
      "Quem tem mais pizza no prato?",
      { exact: true }
    )).toBeVisible();

    const button = (name: string) =>
      page.getByRole("button", { name, exact: true });

    for (let round = 0; round < 4; round++) {
      const fractions = await Promise.all(
        ["A", "B"].map(async (side) => {
          const reference = button(`Escolher Pizza ${side}`)
            .locator('[aria-label]')
            .filter({
              hasNot: page.locator('[aria-label]')
            });

          const labels = await reference.evaluateAll(
            elements => elements.map(
              element => element.getAttribute("aria-label")
            )
          );

          const matches = labels
            .map(label => label?.match(
              /^Fração (\d+) sobre (\d+)$/
            ))
            .filter(Boolean);

          expect(matches).toHaveLength(1);

          const match = matches[0]!;

          return {
            n: Number(match[1]),
            d: Number(match[2])
          };
        })
      );

      const [a, b] = fractions;

      expect(a.d).toBeGreaterThan(0);
      expect(b.d).toBeGreaterThan(0);

      const difference = a.n * b.d - b.n * a.d;

      const correct = difference > 0
        ? "Escolher Pizza A"
        : difference < 0
          ? "Escolher Pizza B"
          : "Escolher Empate";

      console.log(
        `Duelo ${round + 1}: ${a.n}/${a.d} vs ${b.n}/${b.d} -> ${correct}`
      );

      const submit = button("Conferir duelo");

      await expect(submit).toBeDisabled();

      if (round === 0) {
        const wrong = correct === "Escolher Pizza A"
          ? "Escolher Pizza B"
          : "Escolher Pizza A";

        await button(wrong).click();
        await expect(submit).toBeEnabled();
        await submit.click();

        await expect(page.getByText(
          "Quase lá — tente outro caminho!",
          { exact: true }
        )).toBeVisible();

        await expect(page.getByText(/Ops! Dica:/))
          .toBeVisible();

        await expect(button("Próximo duelo!"))
          .toHaveCount(0);
      }

      await button(correct).click();
      await expect(submit).toBeEnabled();
      await submit.click();

      await expect(page.getByText(
        "Pedido Perfeito!",
        { exact: true }
      )).toBeVisible();

      const next = button(
        round < 3 ? "Próximo duelo!" : "Pegar estrelas!"
      );

      await expect(next).toBeEnabled();
      await next.click();
    }

    await expectTwoStarVictory(page);
    await expect(button("Conferir duelo")).toHaveCount(0);
  });

  test("Fluxo 5: Frações Equivalentes — seleção de opção e conferência de resposta", async ({ page }) => {
    await page.goto("/equivalent");

    for (let round = 0; round < 4; round++) {
      await solveMathRound(page, "equivalent");

      const next = page.getByRole("button", {
        name: round < 3 ? "Próximo desafio" : "Pegar estrelas!",
        exact: true
      });

      await expect(next).toBeEnabled();
      await next.click();
    }

    await expect(page.getByRole("radio")).toHaveCount(0);
    await expect(page.getByRole("button", {
      name: "Pegar estrelas!",
      exact: true
    })).toHaveCount(0);
  });

  test("Fluxo 6: Operações Matemáticas — seleção de opção e conferência de resposta", async ({ page }) => {
    await page.goto("/operations");

    for (let round = 0; round < 4; round++) {
      await solveMathRound(page, "operations");

      const next = page.getByRole("button", {
        name: round < 3 ? "Próximo desafio" : "Pegar estrelas!",
        exact: true
      });

      await expect(next).toBeEnabled();
      await next.click();
    }

    await expect(page.getByRole("radio")).toHaveCount(0);
    await expect(page.getByRole("button", {
      name: "Pegar estrelas!",
      exact: true
    })).toHaveCount(0);
  });

  test("Fluxo 7: Conversão Decimal — seleção de opção decimal e conferência", async ({ page }) => {
    await page.goto("/decimal");

    for (let round = 0; round < 4; round++) {
      await solveMathRound(page, "decimal");

      const next = page.getByRole("button", {
        name: round < 3 ? "Próximo desafio" : "Pegar estrelas!",
        exact: true
      });

      await expect(next).toBeEnabled();
      await next.click();
    }

    await expect(page.getByRole("radio")).toHaveCount(0);
    await expect(page.getByRole("button", {
      name: "Pegar estrelas!",
      exact: true
    })).toHaveCount(0);
  });

  test("Fluxo 8: Entrega na Reta — localização, erro e conclusão", async ({ page }) => {
    await page.goto("/number-line");

    const button = (name: string) =>
      page.getByRole("button", { name, exact: true });

    for (let round = 0; round < 4; round++) {
      await expect(page.getByText(
        "Missão de Entrega",
        { exact: true }
      )).toBeVisible();

      const pattern = /^Estacione a motoca em (\d+)\/(\d+)$/;

      const prompt = page.getByText(pattern);

      await expect(prompt).toHaveCount(1);

      const match = (await prompt.innerText()).match(pattern);

      if (!match) {
        throw new Error("Fração da entrega não identificada.");
      }

      const n = Number(match[1]);
      const d = Number(match[2]);

      expect(d).toBeGreaterThan(0);

      const stops = page.getByRole("button", {
        name: /^Parada \d+ de \d+$/
      });

      await expect(stops.first()).toBeVisible();

      const label = await stops.first()
        .getAttribute("aria-label");

      const stopMatch = label?.match(
        /^Parada \d+ de (\d+)$/
      );

      if (!stopMatch) {
        throw new Error("Divisão da reta não identificada.");
      }

      const total = Number(stopMatch[1]);

      expect(total).toBeGreaterThan(0);
      expect(total % 2).toBe(0);

      await expect(stops).toHaveCount(total + 1);

      const divisions = total / 2;
      const target = n * divisions / d;

      expect(Number.isInteger(target)).toBe(true);
      expect(target).toBeGreaterThanOrEqual(0);
      expect(target).toBeLessThanOrEqual(total);

      console.log(
        `Entrega ${round + 1}: ${n}/${d} -> parada ${target} de ${total}`
      );

      const submit = button("Estacionar aqui!");

      await expect(submit).toBeDisabled();

      if (round === 0) {
        const wrong = target === 0 ? 1 : 0;

        await button(`Parada ${wrong} de ${total}`).click();

        await expect(submit).toBeEnabled();
        await submit.click();

        await expect(page.getByText(
          "Quase lá — tente outro caminho!",
          { exact: true }
        )).toBeVisible();

        await expect(page.getByText(
          /Ops, estacionou na casa errada! Dica:/
        )).toBeVisible();

        await expect(button("Próxima entrega"))
          .toHaveCount(0);
      }

      await button(`Parada ${target} de ${total}`).click();

      await expect(submit).toBeEnabled();
      await submit.click();

      await expect(page.getByText(
        "Pedido Perfeito!",
        { exact: true }
      )).toBeVisible();

      const next = button(
        round < 3 ? "Próxima entrega" : "Pegar estrelas!"
      );

      await expect(next).toBeEnabled();
      await next.click();
    }

    await expectTwoStarVictory(page);

    await expect(page.getByRole("button", {
      name: /^Parada \d+ de \d+$/
    })).toHaveCount(0);
  });

  test("Fluxo 9: Duelo Relâmpago — treino, matemática, combo e vidas", async ({ page }) => {
    await page.clock.install();
    await page.goto("/arcade");

    await expect(page.getByRole("heading", {
      name: "Duelo Relâmpago!",
      exact: true
    })).toBeVisible();

    await expect(page.getByText("Tempo de partida: 45s", {
      exact: true
    })).toBeVisible();

    for (const [mode, duration] of [
      ["Fácil", "1 min"],
      ["Difícil", "25s"],
      ["Médio", "45s"]
    ]) {
      await page.getByRole("tab", {
        name: mode,
        exact: true
      }).click();

      await expect(page.getByText(
        `Tempo de partida: ${duration}`,
        { exact: true }
      )).toBeVisible();
    }

    const record = page.getByText(/^Recorde atual: \d+ pontos$/);
    await expect(record).toBeVisible();
    const initialRecord = await record.innerText();

    const readEconomy = () => page.evaluate(() =>
      localStorage.getItem("@fatiamatica/profile-v2")
    );

    const initialEconomy = await readEconomy();

    await page.getByRole("tab", {
      name: "Treino",
      exact: true
    }).click();

    await expect(page.getByText(
      "Modo Treino: sem relógio, sem pontuação na economia.",
      { exact: true }
    )).toBeVisible();

    await page.getByRole("button", {
      name: "Começar Duelo!",
      exact: true
    }).click();

    await expect(page.getByText("∞", { exact: true })).toBeVisible();
    await expect(page.getByLabel("3 de 3 vidas restantes", { exact: true })).toBeVisible();
    await expect(page.getByText("0 pts", { exact: true })).toBeVisible();

    await page.clock.pauseAt(new Date(
      await page.evaluate(() => Date.now() + 100)
    ));

    await page.clock.fastForward(61000);

    await expect(page.getByText("∞", { exact: true })).toBeVisible();
    await expect(page.getByLabel("3 de 3 vidas restantes", { exact: true })).toBeVisible();

    for (const [gain, total] of [[25, 25], [30, 55]]) {
      const { correct } = await solveArcadeQuestion(page);
      await correct.click();

      await expect(page.getByText(
        `Mandou bem! +${gain} pts`,
        { exact: true }
      )).toBeVisible();

      await expect(page.getByText(
        `${total} pts`,
        { exact: true }
      )).toBeVisible();

      await expect(page.getByLabel("3 de 3 vidas restantes", { exact: true })).toBeVisible();

      await page.clock.runFor(250);
    }

    await expect(page.getByText("Combo ×2", {
      exact: true
    })).toBeVisible();

    for (const lives of [2, 1, 0]) {
      const { wrong } = await solveArcadeQuestion(page);
      await wrong.click();

      if (lives > 0) {
        await expect(page.getByLabel(`${lives} de 3 vidas restantes`, { exact: true })).toBeVisible();

        await expect(page.getByText(
          /^A resposta certa era .+!$/
        )).toBeVisible();

        await expect(page.getByText("55 pts", {
          exact: true
        })).toBeVisible();

        await expect(page.getByText(/^Combo ×/)).toHaveCount(0);

        await page.clock.runFor(700);
      }
    }

    await expect(page.getByText("Treino Encerrado!", {
      exact: true
    })).toBeVisible();

    await expect(page.getByText("55 pontos", {
      exact: true
    })).toBeVisible();

    await expect(page.getByText(
      "O Modo Treino não pontua na economia.",
      { exact: true }
    )).toBeVisible();

    await page.getByRole("button", {
      name: "Novo Duelo!",
      exact: true
    }).click();

    await page.clock.resume();

    await expect(record).toHaveText(initialRecord);
    expect(await readEconomy()).toEqual(initialEconomy);

    await page.reload();
    await expect(record).toHaveText(initialRecord);
    expect(await readEconomy()).toEqual(initialEconomy);

    await page.getByRole("tab", {
      name: "Treino",
      exact: true
    }).click();

    await page.getByRole("button", {
      name: "Começar Duelo!",
      exact: true
    }).click();

    await expect(page.getByLabel("3 de 3 vidas restantes", { exact: true })).toBeVisible();

    await expect(page.getByText("0 pts", {
      exact: true
    })).toBeVisible();

    await expect(page.getByText("∞", {
      exact: true
    })).toBeVisible();
  });

  test("Fluxo 10: Bancada Mágica — criação de frações e dica", async ({ page }) => {
    await page.goto("/sandbox");
    await expect(page.getByText("Bancada Mágica")).toBeVisible();

    const trayA = page.getByRole("button", {
      name: "Bandeja A · Usar",
      exact: true
    });

    await expect(trayA).toBeVisible();
    await expect(page.getByRole("button", {
      name: "Bandeja B ✓ Ativa",
      exact: true
    })).toBeVisible();

    await page.getByRole("button", {
      name: "Ver dica",
      exact: true
    }).click();

    await expect(page.getByText("Ocultar")).toBeVisible();

    await trayA.click();

    await expect(page.getByRole("button", {
      name: "Bandeja A ✓ Ativa",
      exact: true
    })).toBeVisible();

    const half = page.getByRole("button", {
      name: "Remover fração 1 sobre 2",
      exact: true
    });

    await expect(half).toHaveCount(1);
    await half.click();
    await expect(half).toHaveCount(0);

    const quarter = page.getByRole("button", {
      name: "Adicionar fração 1/4",
      exact: true
    });

    await quarter.click();
    await quarter.click();

    await expect(page.getByRole("img", {
      name: "Bandeja A igual a 1/2",
      exact: true
    })).toBeVisible();

    await expect(page.getByRole("img", {
      name: "Bandeja B igual a 1/2",
      exact: true
    })).toBeVisible();

    await expect(page.getByRole("button", {
      name: "Remover fração 1 sobre 4",
      exact: true
    })).toHaveCount(4);

    await expect(page.getByText(
      "Mesmo tamanho! 1/2 = 1/2",
      { exact: true }
    )).toBeVisible();
  });

  test("Fluxo 11: Responsividade — layout compacto e móvel", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await completeOnboarding(page, "Chef Compacto");

    for (const viewport of [
      { width: 375, height: 667 },
      { width: 390, height: 844 },
      { width: 1280, height: 800 }
    ]) {
      await page.setViewportSize(viewport);
      await page.goto("/adventure");

      await expect(page.getByText("Seu progresso", {
        exact: true
      })).toBeVisible();

      for (const tab of ["Aventura", "Arcade", "Perfil"]) {
        await expect(page.getByRole("tab", {
          name: tab,
          exact: true
        })).toBeInViewport();
      }

      await page.goto("/pizza");

      await expect(page.getByText("Monte a Pizza", {
        exact: true
      })).toBeVisible();

      await expect(page.getByText("Pedido", {
        exact: true
      })).toBeVisible();

      await expect(page.getByRole("button", {
        name: "Entregar pizza!",
        exact: true
      })).toBeInViewport();

      const dimensions = await page.evaluate(() => ({
        width: window.innerWidth,
        content: document.documentElement.scrollWidth
      }));

      expect(dimensions.content).toBeLessThanOrEqual(
        dimensions.width + 1
      );
    }
  });

  test("Fluxo 12: Console sem erros JavaScript nas páginas principais", async ({ page }) => {
    const errors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error" && !msg.text().includes("favicon")) {
        errors.push(msg.text());
      }
    });
    page.on("pageerror", (err) => {
      if (!err.message.includes("favicon")) {
        errors.push(err.message);
      }
    });

    const routes = ["/", "/home", "/pizza", "/compare", "/equivalent", "/operations", "/decimal", "/number-line", "/quantity", "/arcade", "/sandbox", "/shop", "/progress", "/about"];

    for (const route of routes) {
      await page.goto(route);
      await page.waitForLoadState("networkidle");
    }

    expect(errors, `Erros de console encontrados: ${errors.join(" | ")}`).toHaveLength(0);
  });

  test("Fluxo 13: Persistência — nome, som, recompensas e reset", async ({ page }) => {
    await completeOnboarding(page, "Chef Inicial");

    await page.getByRole("tab", {
      name: "Perfil",
      exact: true
    }).click();

    await page.getByRole("button", {
      name: "Configurações",
      exact: true
    }).click();

    await page.getByRole("button", {
      name: "Editar nome",
      exact: true
    }).click();

    await page.getByLabel("Nome do Chef", {
      exact: true
    }).fill("Chef Persistente");

    await page.getByRole("button", {
      name: "Salvar",
      exact: true
    }).click();

    await page.getByRole("button", {
      name: "Desligar sons do jogo",
      exact: true
    }).click();

    await expect(page.getByRole("button", {
      name: "Ligar sons do jogo",
      exact: true
    })).toBeVisible();

    await expect.poll(async () => {
      const saved = await readSavedProgress(page);
      return saved.profile;
    }).toMatchObject({
      chefName: "Chef Persistente",
      soundEnabled: false,
      onboardingCompleted: true,
      coins: 30,
      xp: 0
    });

    const before = await readSavedProgress(page);

    expect(before.attempts ?? []).toHaveLength(0);

    await page.goto("/pizza");
    await completePizzaSession(page);

    await expect.poll(async () => {
      const saved = await readSavedProgress(page);
      return saved.profile;
    }).toMatchObject({
      chefName: "Chef Persistente",
      soundEnabled: false,
      coins: 75,
      xp: 110
    });

    const completed = await readSavedProgress(page);

    expect(completed.attempts).toHaveLength(4);

    expect(completed.attempts.every(
      (attempt: { correct: boolean }) =>
        attempt.correct === true
    )).toBe(true);

    expect(Object.values(
      completed.profile.worldStars
    )).toEqual([3]);

    expect(completed.profile.achievements.length)
      .toBeGreaterThan(0);

    await page.getByRole("button", {
      name: "Voltar à Aventura",
      exact: true
    }).click();

    await expect(page).toHaveURL(/\/adventure$/);

    await page.reload();

    await expect(page.getByText(
      /Olá Chef Persistente!/
    )).toBeVisible();

    await expect(page.getByLabel(
      "75 queijos",
      { exact: true }
    ).first()).toBeVisible();

    expect(await readSavedProgress(page))
      .toEqual(completed);

    await page.getByRole("tab", {
      name: "Perfil",
      exact: true
    }).click();

    await page.getByRole("button", {
      name: "Configurações",
      exact: true
    }).click();

    await expect(page.getByRole("button", {
      name: "Ligar sons do jogo",
      exact: true
    })).toBeVisible();

    const reset = page.getByRole("button", {
      name: "Zerar progresso",
      exact: true
    });

    await reset.click();

    await expect(page.getByText(
      "Isso apaga o progresso salvo, incluindo estrelas e conquistas.",
      { exact: true }
    )).toBeVisible();

    await page.getByRole("button", {
      name: "Cancelar",
      exact: true
    }).click();

    await expect(reset).toBeVisible();

    expect(await readSavedProgress(page))
      .toEqual(completed);

    await reset.click();

    await page.getByRole("button", {
      name: "Confirmar",
      exact: true
    }).click();

    await expect.poll(
      () => readSavedProgress(page)
    ).toEqual({
      profile: null,
      attempts: null
    });

    await page.reload();

    expect(await readSavedProgress(page))
      .toEqual({
        profile: null,
        attempts: null
      });

    await page.goto("/");

    await expect(page.getByText(
      "Bem-vindo, chef!",
      { exact: true }
    )).toBeVisible();
  });

  test("Fluxo 14: Tutorial interativo completo", async ({ page }) => {
    await page.goto("/");

    const button = (name: string) =>
      page.getByRole("button", { name, exact: true });

    const step = async (number: number, title: string) => {
      await expect(page.getByLabel(
        `Etapa ${number} de 7`,
        { exact: true }
      )).toBeVisible();

      await expect(page.getByText(
        title, { exact: true }
      )).toBeVisible();
    };

    await step(1, "Bem-vindo, chef!");
    await button("Começar").click();

    await step(2, "Seu nome, chef?");
    await page.getByLabel("Nome do Chef").fill("Chef Tutorial");
    await button("Continuar").click();

    await step(3, "Explore a pizzaria!");
    await button("Próximo").click();

    await step(4, "Vamos aprender 1/2!");

    await expect(button("Conferir")).toBeDisabled();

    const pizza = page.getByRole("button", {
      name: "Pizza dividida em duas fatias",
      exact: true
    });

    await expect(pizza).toBeVisible();
    await expect(pizza).toBeEnabled();

    await expect(page.getByText(
      "0/2", { exact: true }
    )).toBeVisible();

    const bounds = await pizza.boundingBox();

    if (!bounds) {
      throw new Error("Dimensoes da pizza nao identificadas");
    }

    console.log(
      "[Tutorial] Pizza:",
      await pizza.evaluate(element => element.outerHTML)
    );

    await pizza.click({
      position: {
        x: bounds.width * 0.72,
        y: bounds.height * 0.50
      }
    });

    await expect(page.getByText(
      "1/2", { exact: true }
    )).toBeVisible();

    console.log("[Tutorial] Uma de duas fatias selecionada.");

    await expect(button("Conferir")).toBeEnabled();
    await button("Conferir").click();

    await expect(page.getByText(
      "Parabéns, chef! Uma de duas fatias representa 1/2.",
      { exact: true }
    )).toBeVisible();

    await button("Próximo").click();

    await step(5, "Jogo da Memória");
    await expect(button("Próximo")).toBeDisabled();

    const cards = page.locator(
      '[role="button"][aria-label^="Carta "]'
    );

    const hidden = button("Carta virada para baixo");

    const matched = page.getByRole("button", {
      name: /, par encontrado$/
    });

    await expect(cards).toHaveCount(4);
    await expect(hidden).toHaveCount(4);

    for (let i = 0; i < 4; i++) {
      for (let j = i + 1; j < 4; j++) {
        const first = cards.nth(i);
        const second = cards.nth(j);

        const firstLabel = await first.getAttribute("aria-label");
        const secondLabel = await second.getAttribute("aria-label");

        if (
          firstLabel !== "Carta virada para baixo" ||
          secondLabel !== "Carta virada para baixo"
        ) {
          continue;
        }

        const previous = await matched.count();

        await first.click();
        const revealedFirst = await first.getAttribute("aria-label");

        await second.click();
        const revealedSecond = await second.getAttribute("aria-label");

        console.log(
          `[Memoria] ${revealedFirst} | ${revealedSecond}`
        );

        await expect.poll(async () => {
          const found = await matched.count();

          if (found === previous + 2) return true;

          return (
            await first.getAttribute("aria-label") ===
              "Carta virada para baixo" &&
            await second.getAttribute("aria-label") ===
              "Carta virada para baixo"
          );
        }).toBe(true);

        if (await matched.count() === 4) break;
      }

      if (await matched.count() === 4) break;
    }

    await expect(matched).toHaveCount(4);

    await expect(page.getByText(
      "Parabéns! Você encontrou os dois pares!",
      { exact: true }
    )).toBeVisible();

    await expect(button("Próximo")).toBeEnabled();
    await button("Próximo").click();

    await step(6, "Suas recompensas!");

    for (const reward of [
      "Queijos", "Estrelas", "Medalhas", "Experiência"
    ]) {
      await expect(page.getByText(
        reward, { exact: true }
      )).toBeVisible();
    }

    await button("Próximo").click();

    await step(7, "Tudo pronto, Chef Tutorial!");
    await button("Vamos jogar!").click();

    await expect(page).toHaveURL(/\/adventure$/);

    await expect.poll(async () => {
      const saved = await readSavedProgress(page);
      return saved.profile;
    }).toMatchObject({
      chefName: "Chef Tutorial",
      onboardingCompleted: true
    });

    await page.reload();

    await expect(page.getByText(
      /Olá Chef Tutorial!/
    )).toBeVisible();
  });

  test("Fluxo 15: Estrelas e recompensas sem duplicacao", async ({ page }) => {
    await completeOnboarding(page, "Chef Recompensas");

    await expect.poll(async () => {
      const saved = await readSavedProgress(page);
      return saved.profile;
    }).toMatchObject({
      coins: 30,
      xp: 0
    });

    const sessions = [
      { mistake: true, stars: 2, coins: 60, xp: 65, attempts: 5 },
      { mistake: false, stars: 3, coins: 75, xp: 110, attempts: 9 },
      { mistake: false, stars: 3, coins: 75, xp: 110, attempts: 13 },
      { mistake: true, stars: 3, coins: 75, xp: 110, attempts: 18 }
    ];

    for (const [index, session] of sessions.entries()) {
      await page.goto("/pizza");

      await completePizzaSession(page, session.mistake);

      await expect.poll(async () => {
        const saved = await readSavedProgress(page);

        return {
          coins: saved.profile?.coins,
          xp: saved.profile?.xp,
          stars: Object.values(saved.profile?.worldStars ?? {}),
          attempts: saved.attempts?.length
        };
      }).toEqual({
        coins: session.coins,
        xp: session.xp,
        stars: [session.stars],
        attempts: session.attempts
      });

      console.log(
        `[Recompensas] Partida ${index + 1}: ` +
        `${session.stars} estrelas, ` +
        `${session.coins} queijos, ${session.xp} XP`
      );

      await page.getByRole("button", {
        name: "Voltar à Aventura",
        exact: true
      }).click();

      await expect(page).toHaveURL(/\/adventure$/);
    }

    const completed = await readSavedProgress(page);

    await page.reload();

    await expect(page.getByLabel(
      "75 queijos", { exact: true }
    ).first()).toBeVisible();

    expect(await readSavedProgress(page)).toEqual(completed);
  });

  test("Fluxo 16: Arcade cronometrado e recorde persistido", async ({ page }) => {
    await completeOnboarding(page, "Chef Cronometro");

    await page.clock.install();
    await page.goto("/arcade");

    const button = (name: string) =>
      page.getByRole("button", { name, exact: true });

    const text = (value: string) =>
      page.getByText(value, { exact: true });

    const modes = [
      { name: "Fácil", seconds: 60 },
      { name: "Médio", seconds: 45 },
      { name: "Difícil", seconds: 25 }
    ];

    for (const mode of modes) {
      await page.getByRole("tab", {
        name: mode.name,
        exact: true
      }).click();

      await button("Começar Duelo!").click();

      await expect(text(`${mode.seconds}s`)).toBeVisible();
      await expect(text("3/3")).toBeVisible();
      await expect(text("0 pts")).toBeVisible();

      await page.clock.pauseAt(new Date(
        await page.evaluate(() => Date.now() + 100)
      ));

      const { correct } = await solveArcadeQuestion(page);

      await correct.click();

      await expect(text("25 pts")).toBeVisible();

      await page.clock.runFor(250);

      await page.clock.fastForward(5000);

      await expect.poll(async () => {
        const timer = page.getByText(/^\d+s$/);
        const value = await timer.innerText();
        return Number.parseInt(value, 10);
      }).toBeLessThan(mode.seconds);

      await expect(text("3/3")).toBeVisible();

      await page.clock.fastForward(mode.seconds * 1000);

      await expect(text("Tempo Esgotado!")).toBeVisible();
      await expect(text("25 pontos")).toBeVisible();

      await expect(page.getByLabel(
        "3 vidas restantes", { exact: true }
      )).toBeVisible();

      await page.clock.resume();

      await expect.poll(async () => {
        const saved = await readSavedProgress(page);
        return saved.profile;
      }).toMatchObject({
        arcadeHighScore: 25,
        coins: 30,
        xp: 0
      });

      await button("Novo Duelo!").click();

      await expect(text(
        "Recorde atual: 25 pontos"
      )).toBeVisible();

      console.log(
        `[Cronometro] ${mode.name}: ${mode.seconds}s, ` +
        "tempo esgotado, 3 vidas, recorde 25"
      );
    }

    await page.reload();

    await expect(text(
      "Recorde atual: 25 pontos"
    )).toBeVisible();

    const saved = await readSavedProgress(page);

    expect(saved.profile).toMatchObject({
      arcadeHighScore: 25,
      coins: 30,
      xp: 0
    });
  });


});


// Resolve as questões pela interface, sem consultar o gabarito interno.
async function solveMathRound(
  page: import("@playwright/test").Page,
  kind: "equivalent" | "operations" | "decimal"
) {
  const radios = page.getByRole("radio");
  await expect(radios.first()).toBeVisible();

  let expected: number;

  if (kind === "operations") {
    const pattern = /Calcule\s+(\d+)\s*\/\s*(\d+)\s*([+\-−])\s*(\d+)\s*\/\s*(\d+)/;
    const prompt = page.getByText(pattern);
    await expect(prompt).toHaveCount(1);

    const match = (await prompt.innerText()).match(pattern);
    if (!match) throw new Error("Operação não identificada");

    const [, a, b, op, c, d] = match;
    expected = Number(a) / Number(b) +
      (op === "+" ? 1 : -1) * Number(c) / Number(d);
  } else {
    const reference = page.getByRole("img", {
      name: /^Fração \d+ sobre \d+$/
    }).and(
      page.locator('[role="img"]:not([role="radio"] *)')
    );

    await expect(reference).toHaveCount(1);

    const label = await reference.getAttribute("aria-label");
    const match = label?.match(/^Fração (\d+) sobre (\d+)$/);

    if (!match) throw new Error("Fração não identificada");

    expected = Number(match[1]) / Number(match[2]);
  }

  const matches: number[] = [];

  for (let i = 0; i < await radios.count(); i++) {
    const radio = radios.nth(i);
    const label = (
      (await radio.getAttribute("aria-label")) ??
      (await radio.innerText())
    ).trim();

    const fraction = label.match(/^(\d+)\s*\/\s*(\d+)$/);
    const decimal = label.match(/^\d+(?:[,.]\d+)?$/);

    const value = fraction
      ? Number(fraction[1]) / Number(fraction[2])
      : decimal
        ? Number(label.replace(",", "."))
        : NaN;

    if (Number.isFinite(value) &&
        Math.abs(value - expected) < 1e-9) {
      matches.push(i);
    }
  }

  expect(matches, "Deve existir uma única resposta correta")
    .toHaveLength(1);

  const correct = radios.nth(matches[0]);

  await correct.click();
  await expect(correct).toHaveAttribute("aria-checked", "true");

  await page.getByRole("button", {
    name: "Conferir resposta",
    exact: true
  }).click();

  await expect(page.getByText("Pedido Perfeito!", {
    exact: true
  })).toBeVisible();
}


async function completeOnboarding(
  page: Page,
  chefName: string
) {
  await page.goto("/");

  const step = async (number: number, title: string) => {
    await expect(page.getByLabel(
      `Etapa ${number} de 7`,
      { exact: true }
    )).toBeVisible();

    await expect(page.getByText(title, {
      exact: true
    })).toBeVisible();
  };

  const button = (name: string) =>
    page.getByRole("button", { name, exact: true });

  await step(1, "Bem-vindo, chef!");
  await button("Começar").click();

  await step(2, "Seu nome, chef?");
  await page.getByLabel("Nome do Chef").fill(chefName);
  await button("Continuar").click();

  await step(3, "Explore a pizzaria!");
  await button("Próximo").click();

  await step(4, "Vamos aprender 1/2!");
  await expect(button("Conferir")).toBeDisabled();
  await button("Pular").click();

  await step(5, "Jogo da Memória");
  await expect(button("Próximo")).toBeDisabled();
  await button("Pular").click();

  await step(6, "Suas recompensas!");

  for (const reward of [
    "Queijos", "Estrelas", "Medalhas", "Experiência"
  ]) {
    await expect(page.getByText(reward, {
      exact: true
    })).toBeVisible();
  }

  await button("Próximo").click();

  await step(7, `Tudo pronto, ${chefName}!`);
  await button("Vamos jogar!").click();

  await expect(page).toHaveURL(/\/adventure$/);
}


// Resolve os pedidos utilizando somente a interface.
async function completePizzaSession(
  page: Page,
  testMistake = false
) {
  await expect(page.getByText("Monte a Pizza", {
    exact: true
  })).toBeVisible();

  for (let round = 0; round < 4; round++) {
    await expect(page.getByText("Pedido", {
      exact: true
    })).toBeVisible();

    const reference = page.getByRole("img", {
      name: /^Fração \d+ sobre \d+$/
    }).and(
      page.locator('[role="img"]:not([role="checkbox"] *)')
    );

    await expect(reference).toHaveCount(1);

    const label = await reference.getAttribute("aria-label");
    const match = label?.match(/^Fração (\d+) sobre (\d+)$/);

    if (!match) {
      throw new Error("Pedido não identificado.");
    }

    const numerator = Number(match[1]);
    const denominator = Number(match[2]);

    const slices = page.getByRole("checkbox", {
      name: /^Fatia \d+ de \d+$/
    });

    await expect(slices.first()).toBeVisible();

    const sliceLabel = await slices.first()
      .getAttribute("aria-label");

    const sliceMatch = sliceLabel?.match(
      /^Fatia \d+ de (\d+)$/
    );

    if (!sliceMatch) {
      throw new Error("Divisão da pizza não identificada.");
    }

    const total = Number(sliceMatch[1]);
    const selected = numerator * total / denominator;

    expect(Number.isInteger(selected)).toBe(true);
    expect(selected).toBeGreaterThan(0);
    expect(selected).toBeLessThanOrEqual(total);

    await expect(slices).toHaveCount(total);

    const checked = slices.and(
      page.locator('[aria-checked="true"]')
    );

    await expect(checked).toHaveCount(0);

    const submit = page.getByRole("button", {
      name: "Entregar pizza!",
      exact: true
    });

    if (round === 0 && testMistake) {
      await submit.click();

      await expect(page.getByText(
        "Quase lá — tente outro caminho!",
        { exact: true }
      )).toBeVisible();

      await expect(page.getByText(/Dica:/)).toBeVisible();

      await expect(page.getByRole("button", {
        name: "Próximo pedido",
        exact: true
      })).toHaveCount(0);
    }

    for (let i = 1; i <= selected; i++) {
      const slice = page.getByRole("checkbox", {
        name: `Fatia ${i} de ${total}`,
        exact: true
      });

      await slice.click();
      await expect(slice).toHaveAttribute(
        "aria-checked", "true"
      );
    }

    await expect(checked).toHaveCount(selected);

    await submit.click();

    await expect(page.getByText("Pedido Perfeito!", {
      exact: true
    })).toBeVisible();

    const next = page.getByRole("button", {
      name: round < 3
        ? "Próximo pedido"
        : "Pegar estrelas!",
      exact: true
    });

    await expect(next).toBeEnabled();
    await next.click();
  }

  await expect(page.getByText("Fornada Completa!", {
    exact: true
  })).toBeVisible();

  const stars = page.getByLabel(
    /^[123] de 3 estrelas$/
  );

  await expect(stars).toBeVisible();

  await expect(stars).toHaveAttribute(
    "aria-label",
    testMistake ? "2 de 3 estrelas" : "3 de 3 estrelas"
  );

  await expect(page.getByRole("checkbox")).toHaveCount(0);

  await expect(page.getByRole("button", {
    name: "Voltar à Aventura",
    exact: true
  })).toBeEnabled();
}


// Leitura somente para verificar a persistencia real.
// Nao altera o armazenamento nem consulta gabaritos.
async function readSavedProgress(page: Page) {
  return page.evaluate(() => {
    const profile = localStorage.getItem(
      "@fatiamatica/profile-v2"
    );

    const attempts = localStorage.getItem(
      "@fatiamatica/progress-v2"
    );

    return {
      profile: profile ? JSON.parse(profile) : null,
      attempts: attempts ? JSON.parse(attempts) : null
    };
  });
}


async function expectTwoStarVictory(page: Page) {
  await expect(page.getByText(
    "Fornada Completa!",
    { exact: true }
  )).toBeVisible();

  await expect(page.getByLabel(
    "2 de 3 estrelas",
    { exact: true }
  )).toBeVisible();

  await expect(page.getByRole("button", {
    name: "Voltar à Aventura",
    exact: true
  })).toBeEnabled();
}

async function solveArcadeQuestion(
  page: import("@playwright/test").Page
) {
  const pattern = /^(Que fração esta pizza mostra\?|Quanto vale \d+\/\d+ no medidor digital\?|Qual fração vale mais: \d+\/\d+ ou \d+\/\d+\?|Quanto é \d+\/\d+ de \d+\?)$/;

  const prompt = page.getByText(pattern);
  await expect(prompt).toHaveCount(1);
  await expect(prompt).toBeVisible();

  const question = (await prompt.innerText()).trim();

  const options = page.getByRole("button", {
    name: /^(?:\d+\/\d+|\d+(?:[,.]\d+)?|São iguais)$/
  });

  await expect(options).toHaveCount(3);

  const value = (text: string): number => {
    const fraction = text.match(/^(\d+)\/(\d+)$/);
    return fraction
      ? Number(fraction[1]) / Number(fraction[2])
      : Number(text.replace(",", "."));
  };

  let expected: number | string;

  if (question === "Que fração esta pizza mostra?") {
    const pizza = page.getByRole("img", {
      name: "Pizza do desafio",
      exact: true
    });

    await expect(pizza).toBeVisible();

    const sectors = await pizza.evaluate(element => {
      const svg = element.querySelector("svg");
      if (!svg) throw new Error("SVG da pizza ausente");

      const dough = svg.querySelector(
        ':scope > circle[r="84"][fill]:not([fill="none"])'
      )?.getAttribute("fill");

      if (!dough) throw new Error("Cor da massa ausente");

      const paths = Array.from(svg.querySelectorAll(
        ":scope > g > path"
      )).filter(path =>
        /^M 100 100 L /.test(path.getAttribute("d") ?? "")
      );

      return {
        total: paths.length,
        painted: paths.filter(path =>
          path.getAttribute("fill") !== dough
        ).length
      };
    });

    expect(sectors.total).toBeGreaterThan(1);
    expect(sectors.painted).toBeGreaterThan(0);
    expect(sectors.painted).toBeLessThan(sectors.total);

    expected = sectors.painted / sectors.total;

  } else if (question.startsWith("Quanto vale")) {
    const m = question.match(/Quanto vale (\d+)\/(\d+)/);
    if (!m) throw new Error(question);
    expected = Number(m[1]) / Number(m[2]);

  } else if (question.startsWith("Qual fração vale mais")) {
    const m = question.match(
      /(\d+)\/(\d+) ou (\d+)\/(\d+)/
    );
    if (!m) throw new Error(question);

    const [, a, b, c, d] = m;
    const left = Number(a) * Number(d);
    const right = Number(c) * Number(b);

    expected = left === right
      ? "São iguais"
      : left > right
        ? `${a}/${b}`
        : `${c}/${d}`;

  } else {
    const m = question.match(
      /Quanto é (\d+)\/(\d+) de (\d+)/
    );
    if (!m) throw new Error(question);

    expected = Number(m[1]) * Number(m[3]) / Number(m[2]);
  }

  const correctLabels: string[] = [];
  const wrongLabels: string[] = [];

  for (let i = 0; i < await options.count(); i++) {
    const option = options.nth(i);
    await expect(option).toBeEnabled();

    const label = (await option.innerText()).trim();

    const matches = typeof expected === "string"
      ? label === expected
      : Math.abs(value(label) - expected) < 1e-9;

    (matches ? correctLabels : wrongLabels).push(label);
  }

  expect(correctLabels, question).toHaveLength(1);
  expect(wrongLabels, question).toHaveLength(2);

  console.log(
    `[Arcade] ${question} => ${correctLabels[0]}`
  );

  return {
    correct: page.getByRole("button", {
      name: correctLabels[0],
      exact: true
    }),
    wrong: page.getByRole("button", {
      name: wrongLabels[0],
      exact: true
    })
  };
}
