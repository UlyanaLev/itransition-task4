export type Locale = "en" | "ru";

export const TRANSLATIONS = {
  en: {
    title: "Magic Battleground",
    activeMoves: "Active moves:",
    oddHint: "(odd >= 3)",
    settings: "Settings",
    chooseMove:
      "Choose your move — the computer has already made and sealed its choice.",
    moveOrderHint:
      "With 3+ odd moves, each move beats half the moves around the Settings circle.",
    win: "You Win!",
    lose: "You Lose!",
    draw: "Draw!",
    yourMove: "Your move:",
    computerMove: "Computer move:",
    playAgain: "Play Again",
    hmacTitle: "Fair Play / HMAC",
    resultOrderHint: "This result follows the circular order in Settings.",
    hmacHelpHint:
      "After the round, verify the revealed move and key against the commitment.",
    keyRevealed: "Key Revealed",
    locked: "Locked",
    commitment: "Commitment",
    secretKey: "Secret Key",
    secretKeyPlaceholder: "Hidden until round finishes",
    computerMovePlaceholder: "Hidden until round finishes",
    verifyHmac: "Verify HMAC",
    verified: "Verified",
    mismatch: "Mismatch",
    makeMoveFirst: "Make a move first",
    moveSettings: "Move Settings",
    settingsHint: "Drag to reorder. Moves change in pairs (odd >= 3).",
    addTwoMoves: "+ Add 2 Moves",
    reset: "Reset",
    cancel: "Cancel",
    save: "Save",
    removePair: "Remove pair",
    errMinMoves: "At least 3 odd-numbered moves are required.",
    errEmptyName: "Move names cannot be empty.",
    errDuplicateName: "Move names must be unique.",
    errOddCount: "Moves count must be an odd number >= 3.",
    helpTitle: "Rules assistant",
    helpClose: "Close rules assistant",
    helpToggleHint: "Ask about matchups, odds, and HMAC",
    helpQuestionLabel: "Your question",
    helpQuestionPlaceholder: "Ask about the game rules...",
    helpAsk: "Ask",
    helpQuickQuestions: "Quick questions",
    helpQuickCompare: "Does {first} beat {second}?",
    helpQuickBeats: "Which moves beat {move}?",
    helpQuickStrategy: "What is the best strategy?",
    helpQuickHmac: "How does HMAC verification work?",
    helpQuickTerminal: "How do I verify in a terminal?",
    helpCompareWin: "{first} beats {second} under the current move order.",
    helpCompareLose:
      "{first} does not beat {second} under the current move order.",
    helpCompareDraw: "{first} ties with {second}.",
    helpMoveNotFound:
      'I could not match "{move}" to a current move. Current moves: {moves}.',
    helpMovesThatBeat: "Moves that beat {move}: {moves}.",
    helpMovesBeaten: "Moves {move} beats: {moves}.",
    helpStrategyAnswer:
      "With {count} moves, each move beats {half} and loses to {half} others. If both players choose uniformly, a tie has probability 1/{count}, with wins and losses sharing the remaining probability equally. The Settings order determines the circular matchups. Randomize your choices to avoid being predictable.",
    helpInvalidMoveCount:
      "The rules need an odd number of moves, at least 3. Add or remove pairs in Settings.",
    helpHmacAnswer:
      "Before your choice, the computer move is selected and committed as an HMAC-SHA-256 digest using a secret key. After the round, the move and key are revealed. Verification recomputes the digest and compares it with the commitment.",
    helpTerminalTitle: "Verify in your terminal",
    helpHmacTerminal:
      "You can verify independently outside the app with OpenSSL in your own terminal. Replace the example <secret_key> and <move> with the revealed key and exact computer move, then compare the output with the commitment shown before your move. Process substitution <(...) requires bash or zsh. For arbitrary move names, use printf '%s' with shell-safe quoting instead of echo. On Windows Git Bash, OpenSSL may not support process substitution; pipe printf '%s' '<move>' into openssl dgst with the same options instead.",
    helpCopyCommand: "Copy OpenSSL command",
    helpCopied: "Copied",
    helpCopyFailed:
      "Could not copy. Select the command below and copy it manually.",
    helpFallback:
      "I can help with matchups, strategy, and HMAC. Try asking: {examples}",
  },
  ru: {
    title: "Магическое поле битвы",
    activeMoves: "Активных ходов:",
    oddHint: "(нечётное >= 3)",
    settings: "Настройки",
    chooseMove: "Выберите ход — компьютер уже сделал выбор и запечатал его.",
    moveOrderHint:
      "При нечётном числе ходов от 3 каждый побеждает половину по кругу настроек.",
    win: "Победа!",
    lose: "Поражение!",
    draw: "Ничья!",
    yourMove: "Ваш ход:",
    computerMove: "Ход компьютера:",
    playAgain: "Сыграть снова",
    hmacTitle: "Честная игра / HMAC",
    resultOrderHint: "Исход зависит от кругового порядка в настройках.",
    hmacHelpHint: "После раунда сверьте раскрытые ход и ключ с обязательством.",
    keyRevealed: "Ключ раскрыт",
    locked: "Скрыто",
    commitment: "Обязательство",
    secretKey: "Секретный ключ",
    secretKeyPlaceholder: "Скрыто до конца раунда",
    computerMovePlaceholder: "Скрыто до конца раунда",
    verifyHmac: "Проверить HMAC",
    verified: "Подтверждено",
    mismatch: "Не совпадает",
    makeMoveFirst: "Сделайте ход, чтобы проверить HMAC",
    moveSettings: "Настройки ходов",
    settingsHint:
      "Перетаскивайте строки для смены порядка. Ходы меняются парами (нечётное >= 3).",
    addTwoMoves: "+ Добавить 2 хода",
    reset: "Сброс",
    cancel: "Отмена",
    save: "Сохранить",
    removePair: "Удалить пару",
    errMinMoves: "Нужно минимум 3 нечётных хода.",
    errEmptyName: "Название хода не может быть пустым.",
    errDuplicateName: "Названия ходов должны быть уникальными.",
    errOddCount: "Количество ходов должно быть нечётным и >= 3.",
    helpTitle: "Помощник по правилам",
    helpClose: "Закрыть помощник по правилам",
    helpToggleHint: "Вопросы о ходах, шансах и HMAC",
    helpQuestionLabel: "Ваш вопрос",
    helpQuestionPlaceholder: "Спросите о правилах игры...",
    helpAsk: "Спросить",
    helpQuickQuestions: "Быстрые вопросы",
    helpQuickCompare: "Побеждает ли {first} {second}?",
    helpQuickBeats: "Какие ходы побеждают {move}?",
    helpQuickStrategy: "Какая стратегия лучше?",
    helpQuickHmac: "Как работает проверка HMAC?",
    helpQuickTerminal: "Как проверить в терминале?",
    helpCompareWin: "{first} побеждает {second} при текущем порядке ходов.",
    helpCompareLose: "{first} не побеждает {second} при текущем порядке ходов.",
    helpCompareDraw: "{first} и {second} приводят к ничьей.",
    helpMoveNotFound:
      'Не удалось найти ход "{move}" среди текущих. Текущие ходы: {moves}.',
    helpMovesThatBeat: "Ходы, побеждающие {move}: {moves}.",
    helpMovesBeaten: "Ходы, которые побеждает {move}: {moves}.",
    helpStrategyAnswer:
      "При {count} ходах каждый ход побеждает и проигрывает одинаковому числу других ходов: {half}. Если оба игрока выбирают ходы равновероятно, шанс ничьей равен 1/{count}, а оставшаяся вероятность побед и поражений делится поровну. Порядок в настройках определяет круговые связи. Меняйте выбор, чтобы его было сложнее предугадать.",
    helpInvalidMoveCount:
      "Для игры нужно нечётное число ходов, не меньше 3. Добавьте или удалите пары в настройках.",
    helpHmacAnswer:
      "До вашего выбора компьютер выбирает ход и фиксирует его HMAC-SHA-256 обязательством с секретным ключом. После раунда ход и ключ раскрываются. Проверка заново вычисляет дайджест и сравнивает его с обязательством.",
    helpTerminalTitle: "Проверка в терминале",
    helpHmacTerminal:
      "Вы можете самостоятельно проверить результат вне приложения с помощью OpenSSL в своём терминале. Замените примеры <secret_key> и <move> на раскрытые ключ и точное название хода компьютера, затем сравните результат с обязательством, показанным до вашего хода. Подстановка процессов <(...) работает в bash или zsh. Для произвольных названий используйте printf '%s' с безопасным экранированием вместо echo. В Git Bash на Windows OpenSSL может не поддерживать подстановку процессов; вместо неё передайте вывод printf '%s' '<move>' через конвейер в openssl dgst с теми же параметрами.",
    helpCopyCommand: "Скопировать команду OpenSSL",
    helpCopied: "Скопировано",
    helpCopyFailed:
      "Не удалось скопировать. Выделите команду ниже и скопируйте вручную.",
    helpFallback:
      "Я могу объяснить исходы, стратегию и HMAC. Например, спросите: {examples}",
  },
} as const;

export const RULES_ASSISTANT_PATTERNS = {
  en: {
    pair: [
      "^(?:does|can)\\s+(.+?)\\s+(?:beat|defeat)\\s+(.+)$",
      "^(.+?)\\s+(?:beats|defeats)\\s+(.+)$",
    ],
    movesThatBeat: [
      "^(?:which|what) moves\\s+(?:can\\s+)?(?:beat|beats)\\s+(.+)$",
      "^what beats\\s+(.+)$",
    ],
    movesBeaten: [
      "^(?:which|what) moves\\s+(?:does\\s+)?(.+?)\\s+beat$",
      "^what does\\s+(.+?)\\s+beat$",
    ],
    strategy: "\\b(?:strategy|odds|probability|chance|order|settings|best)\\b",
    terminal: "\\b(?:terminal|console|command[ -]line|openssl|bash|zsh)\\b",
    hmac: "\\b(?:hmac|commitment|verification|verify|secret key|hash|fair play|openssl)\\b",
  },
  ru: {
    pair: [
      "^(?:бь[её]т ли|побеждает ли)\\s+(.+?)\\s+(.+)$",
      "^может ли\\s+(.+?)\\s+(?:победить|обыграть)\\s+(.+)$",
      "^(.+?)\\s+(?:побеждает|бь[её]т)\\s+(.+)$",
    ],
    movesThatBeat: [
      "^какие ходы\\s+(?:бьют|побеждают)\\s+(.+)$",
      "^(?:что|кто)\\s+(?:бь[её]т|побеждает)\\s+(.+)$",
    ],
    movesBeaten: [
      "^какие ходы\\s+(?:побеждает|бь[её]т)\\s+(.+)$",
      "^(.+?)\\s+(?:побеждает|бь[её]т)\\s+(?:какие ходы|что|кого)$",
    ],
    strategy: "(?:стратег|шанс|вероятност|поряд|настройк|неч[её]тн|лучше)",
    terminal: "(?:терминал|консол|командн.{0,12}строк|openssl|bash|zsh)",
    hmac: "(?:hmac|openssl|обязательств|провер|секретн.{0,12}ключ|честн|хэш|хеш)",
  },
} as const;

export type TranslationKey = keyof typeof TRANSLATIONS.en;
