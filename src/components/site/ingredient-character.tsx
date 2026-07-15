export type IngredientCharacterKind =
  | "chile"
  | "avocado"
  | "cheese"
  | "cilantro"
  | "tomato";

interface IngredientCharacterProps {
  kind: IngredientCharacterKind;
  label: string;
}

function Face({ x = 160, y = 150 }: { x?: number; y?: number }) {
  return (
    <g className="ingredient-character-face">
      <ellipse cx={x - 18} cy={y} rx="10" ry="14" fill="#fff" stroke="#1b1b1b" strokeWidth="6" />
      <ellipse cx={x + 18} cy={y} rx="10" ry="14" fill="#fff" stroke="#1b1b1b" strokeWidth="6" />
      <circle className="ingredient-character-pupil" cx={x - 15} cy={y + 3} r="4" fill="#1b1b1b" />
      <circle className="ingredient-character-pupil" cx={x + 21} cy={y + 3} r="4" fill="#1b1b1b" />
      <path d={`M${x - 12} ${y + 23} Q${x} ${y + 34} ${x + 12} ${y + 23}`} fill="none" stroke="#1b1b1b" strokeWidth="6" strokeLinecap="round" />
    </g>
  );
}

function Glove({ x, y, flip = false }: { x: number; y: number; flip?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`}>
      <path d="M0 0 C-13 -5 -18 -18 -10 -27 C-3 -34 5 -28 5 -20 C9 -31 20 -32 24 -23 C28 -14 21 -4 11 2Z" fill="#fff" stroke="#1b1b1b" strokeWidth="6" strokeLinejoin="round" />
    </g>
  );
}

export function IngredientCharacter({ kind, label }: IngredientCharacterProps) {
  return (
    <svg
      viewBox="0 0 320 260"
      className={`ingredient-character ingredient-character-${kind}`}
      role="img"
      aria-label={`${label}, ingrediente en estilo caricatura`}
    >
      {kind === "tomato" && (
        <>
          <path d="M93 69 C105 34 133 26 160 48 C186 25 218 38 227 72" fill="#62a83a" stroke="#1b1b1b" strokeWidth="8" strokeLinejoin="round" />
          <path d="M159 55 L143 30 M159 55 L184 32 M159 55 L126 49 M159 55 L198 51" stroke="#1b1b1b" strokeWidth="8" strokeLinecap="round" />
          <path d="M65 132 C65 77 105 54 160 58 C215 54 255 77 255 132 C255 199 216 226 160 226 C104 226 65 199 65 132Z" fill="#f91814" stroke="#1b1b1b" strokeWidth="10" />
          <path d="M92 104 C106 80 126 72 143 70" fill="none" stroke="#ff7770" strokeWidth="12" strokeLinecap="round" />
          <path d="M66 146 C44 145 35 132 29 119" fill="none" stroke="#1b1b1b" strokeWidth="8" strokeLinecap="round" />
          <path d="M254 146 C276 145 285 132 291 119" fill="none" stroke="#1b1b1b" strokeWidth="8" strokeLinecap="round" />
          <Glove x={28} y={118} />
          <Glove x={292} y={118} flip />
          <Face y={139} />
        </>
      )}

      {kind === "chile" && (
        <>
          <path d="M201 67 C205 42 222 28 246 35 C229 42 224 56 225 72" fill="#62a83a" stroke="#1b1b1b" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M54 99 C93 60 154 64 223 76 C258 82 276 105 267 133 C253 180 183 219 82 220 C55 220 39 199 48 176 C62 141 89 125 119 114 C93 111 72 107 54 99Z" fill="#cf241b" stroke="#1b1b1b" strokeWidth="10" strokeLinejoin="round" />
          <path d="M77 101 C126 82 196 91 231 104" fill="none" stroke="#f45a45" strokeWidth="12" strokeLinecap="round" />
          <path d="M72 165 C52 155 42 142 36 127" fill="none" stroke="#1b1b1b" strokeWidth="8" strokeLinecap="round" />
          <Glove x={35} y={126} />
          <Face x={163} y={142} />
        </>
      )}

      {kind === "avocado" && (
        <>
          <path d="M160 34 C126 34 72 111 71 164 C70 211 108 229 160 229 C212 229 250 211 249 164 C248 111 194 34 160 34Z" fill="#78b842" stroke="#1b1b1b" strokeWidth="10" />
          <path d="M160 59 C139 59 99 121 99 163 C99 193 124 207 160 207 C196 207 221 193 221 163 C221 121 181 59 160 59Z" fill="#cde56e" stroke="#1b1b1b" strokeWidth="7" />
          <circle cx="160" cy="169" r="42" fill="#8d4b2b" stroke="#1b1b1b" strokeWidth="8" />
          <path d="M119 94 C130 73 142 65 151 62" fill="none" stroke="#f2f4a6" strokeWidth="10" strokeLinecap="round" />
          <Face y={110} />
          <path d="M75 154 C52 151 43 139 35 126" fill="none" stroke="#1b1b1b" strokeWidth="8" strokeLinecap="round" />
          <path d="M245 154 C268 151 277 139 285 126" fill="none" stroke="#1b1b1b" strokeWidth="8" strokeLinecap="round" />
          <Glove x={34} y={125} />
          <Glove x={286} y={125} flip />
        </>
      )}

      {kind === "cheese" && (
        <>
          <path d="M73 95 C99 61 126 55 160 70 C194 55 221 61 247 95 C269 123 267 178 236 203 C207 226 113 226 84 203 C53 178 51 123 73 95Z" fill="#fff1bd" stroke="#1b1b1b" strokeWidth="10" />
          <path d="M95 92 C119 117 121 170 101 199 M129 76 C149 107 147 182 129 216 M191 76 C171 107 173 182 191 216 M225 92 C201 117 199 170 219 199" fill="none" stroke="#f1c45d" strokeWidth="13" strokeLinecap="round" />
          <path d="M80 132 C56 131 45 117 38 104" fill="none" stroke="#1b1b1b" strokeWidth="8" strokeLinecap="round" />
          <path d="M240 132 C264 131 275 117 282 104" fill="none" stroke="#1b1b1b" strokeWidth="8" strokeLinecap="round" />
          <Glove x={37} y={103} />
          <Glove x={283} y={103} flip />
          <Face y={137} />
        </>
      )}

      {kind === "cilantro" && (
        <>
          <path d="M125 220 L143 108 M160 220 L160 92 M195 220 L178 108 M144 159 L103 112 M176 158 L216 112" stroke="#377d35" strokeWidth="9" strokeLinecap="round" />
          <g fill="#58a845" stroke="#1b1b1b" strokeWidth="7">
            <path d="M147 104 C118 104 107 77 123 60 C135 48 151 57 153 71 C158 48 182 45 194 61 C208 81 190 106 164 105Z" />
            <path d="M102 121 C76 125 62 104 73 84 C82 67 103 73 110 89 C112 68 136 63 149 79 C164 98 142 121 118 120Z" />
            <path d="M202 121 C228 125 242 104 231 84 C222 67 201 73 194 89 C192 68 168 63 155 79 C140 98 162 121 186 120Z" />
          </g>
          <path d="M111 190 C125 180 195 180 209 190 L196 225 C178 235 142 235 124 225Z" fill="#f91814" stroke="#1b1b1b" strokeWidth="8" strokeLinejoin="round" />
          <Face y={202} />
        </>
      )}
    </svg>
  );
}
