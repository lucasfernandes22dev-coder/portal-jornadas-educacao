import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { formationOf } from "../src/data/formations";
import { contrast } from "../src/lib/journeys/identity";
import {
  cycleThemes,
  portalThemeColors,
  resolvePortalTheme,
  themePreference,
} from "../src/lib/portal-theme";

const css = readFileSync("src/app/portal-theme.css", "utf8");
/** Valores institucionais, lidos do primeiro bloco da folha de estilo. */
const base = Object.fromEntries(
  [...css.slice(0, css.indexOf("}")).matchAll(/(--portal-[\w-]+): (#\w{6});/g)].map(
    (match) => [match[1], match[2]],
  ),
);

test("tema: prioridade por página, evento exibido e escolha manual", () => {
  const theme = resolvePortalTheme;
  const preference = "mulher" as const;
  const highlighted = "sustentavel" as const;
  assert.equal(theme({ pathname: "/" }), "institucional");
  assert.equal(theme({ pathname: "/", preference }), "mulher");
  assert.equal(theme({ pathname: "/", preference, highlighted }), "sustentavel");
  // Evento de formação sem identidade oficial mantém o padrão, mesmo com escolha anterior.
  assert.equal(theme({ pathname: "/", preference, highlighted: "diretores" }), "institucional");
  // Nas demais páginas gerais, a escolha da pessoa vem antes do evento.
  for (const pathname of ["/como-funciona", "/eventos", "/participante/perfil"]) {
    assert.equal(theme({ pathname, preference, highlighted }), "mulher");
    assert.equal(theme({ pathname, highlighted }), "sustentavel");
  }
  // Formações e eventos preservam a própria identidade.
  assert.equal(theme({ pathname: "/formacoes/antirracista", preference }), "antirracista");
  assert.equal(theme({ pathname: "/formacoes/espanhol", preference }), "institucional");
  assert.equal(theme({ pathname: "/eventos/a", preference, event: "paz" }), "paz");
  assert.equal(theme({ pathname: "/admin/eventos", highlighted }), "institucional");
  assert.equal(theme({ pathname: "/admin", preference, highlighted }), "mulher");
});

test("tema: troca automática passa pelas jornadas com cores próprias", () => {
  // Cultura de Paz usa a paleta institucional: alternar com ela não mudaria a cor do portal.
  assert.deepEqual([...cycleThemes].sort(), ["antirracista", "mulher", "sustentavel"]);
});

test("tema: cookie aceita somente jornadas com identidade oficial", () => {
  for (const id of ["paz", "antirracista", "sustentavel", "mulher"])
    assert.equal(themePreference(id), id);
  for (const value of [undefined, "", "diretores", "nova-jornada", "institucional", "<b>"])
    assert.equal(themePreference(value), undefined);
});

test("tema: cores oficiais do catálogo e contraste AA nas cinco identidades", () => {
  assert.deepEqual(Object.keys(portalThemeColors).sort(), [
    "antirracista",
    "mulher",
    "paz",
    "sustentavel",
  ]);
  for (const id of ["antirracista", "mulher", "sustentavel"] as const) {
    const { palette } = formationOf(id);
    const colors = portalThemeColors[id]!;
    assert.equal(colors["--portal-primary"], palette.primary);
    assert.equal(colors["--portal-secondary"], palette.secondary);
    assert.equal(colors["--portal-accent"], palette.accent);
    // Nenhuma cor institucional sobra no tema.
    assert.deepEqual(Object.keys(colors).sort(), Object.keys(base).sort());
  }
  assert.equal(base["--portal-primary"], formationOf("paz").palette.primary.toLowerCase());
  const white = "#FFFFFF";
  for (const [id, colors] of Object.entries({ institucional: {}, ...portalThemeColors })) {
    const color = (name: string) =>
      name.startsWith("#") ? name : { ...base, ...colors }[`--portal-${name}`];
    for (const [text, ...surfaces] of [
      ["primary-text", white, "soft", "canvas", "tint", "tint-strong"],
      ["ink", white, "soft", "canvas", "tint"],
      ["muted", white, "soft", "canvas", "tint"],
      ["on-primary", "primary"],
      ["on-primary-soft", "primary"],
      ["highlight", "primary"],
      ["eyebrow", white, "soft", "canvas", "tint"],
      ["eyebrow-on-primary", "primary"],
      [white, "hover", "ink", "primary-text"],
      ["#252535", "accent-surface", "tint", "tint-strong"],
      ["hover", "soft"],
    ])
      for (const surface of surfaces) {
        const ratio = contrast(color(text), color(surface));
        assert.ok(ratio >= 4.5, `${id}: ${text} sobre ${surface} = ${ratio.toFixed(2)}`);
      }
  }
});