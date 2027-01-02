# AI Hardware Optimizer

**[Open AI Hardware Optimizer in English](https://c3neks-bot.github.io/ai-hardware-optimizer/en-index.html) · [Открыть сайт на русском](https://c3neks-bot.github.io/ai-hardware-optimizer/)**

Will a local LLM fit on your GPU? Estimate the memory needed for GGUF weights, the KV cache and other apps, then benchmark your installed model in **Ollama or LM Studio** on Windows.

[Download the English beta for Windows x64](https://github.com/c3neks-bot/ai-hardware-optimizer/releases/download/v0.5.7-beta/AI-Hardware-Optimizer-0.5.7-beta-win-x64-en.zip) · [Release notes and checksum](https://github.com/c3neks-bot/ai-hardware-optimizer/releases/tag/v0.5.7-beta) · [Русская версия](https://c3neks-bot.github.io/ai-hardware-optimizer/windows.html)

[Model finder](https://c3neks-bot.github.io/ai-hardware-optimizer/en-models.html) · [GGUF VRAM calculator](https://c3neks-bot.github.io/ai-hardware-optimizer/en-vram.html) · [Windows setup](https://c3neks-bot.github.io/ai-hardware-optimizer/en-windows.html) · [Benchmark guides](https://c3neks-bot.github.io/ai-hardware-optimizer/en-guides.html)

## Is Ollama running on CPU?

Send a short prompt to a local model, then run `ollama ps` in PowerShell while it replies. If you see **100% CPU**, [check GPU detection on Windows](https://c3neks-bot.github.io/ai-hardware-optimizer/en-ollama-slow-windows.html) before changing layer settings.

If the model is on the GPU but replies still feel slow, [check where Ollama spent the time](https://c3neks-bot.github.io/ai-hardware-optimizer/en-ollama.html#timings). Paste just the timing lines from `--verbose` to compare loading, prompt processing and generation in your browser.

If the GPU works, open **Auto-tune → Get started** in the Windows beta. Compare your baseline with the retest. Keep the original settings if they perform just as well. [Vote on benchmark history after your test](https://c3neks-bot.github.io/ai-hardware-optimizer/en-windows.html#feedback). Voting is optional and public on GitVerse. Keep your logs private.

## Which GPU fits my budget?

[Choose a GPU for your model](https://c3neks-bot.github.io/ai-hardware-optimizer/en-gpu-budget.html). Pick a GGUF file and a context length. Turn on daily price updates or enter your own quotes. The tool finds the lowest price with enough VRAM for one session and shows how much you would need to add if you are over budget. Check driver and runtime support separately.

[RTX 3060 12 GB vs RTX 5060 8 GB for local LLMs](https://c3neks-bot.github.io/ai-hardware-optimizer/en-rtx-3060-vs-5060-llm.html) compares five model and context combinations. See why Qwen3 8B fits both cards at 4K and only one of them at 16K with F16 cache.

[GPU price history charts](https://c3neks-bot.github.io/ai-hardware-optimizer/en-gpu-price-history.html) show 160 observations for 13 specific boards in December 2026. Daily US and Russian market lows are separate series starting December 31. Choose a 7, 30 or 90 day window and copy the page URL to share your selection.

[Public price data](./feed/prices.json) · [Update history](https://github.com/c3neks-bot/ai-hardware-optimizer/actions/workflows/gpu-prices.yml). The daily job reads [IT ВСЁ](https://itvse.ru/stati/ceny-na-videokarty/) for Russian listings and [GPU Restock](https://www.gpurestock.com/agents) for US shippable offers excluding Amazon. Each market has its own date. Prices may exclude taxes and delivery. The calculator contacts GitHub for the shared price file only after you enable updates. Model choices and budgets stay on your device.

## Which model fits my GPU?

Choose a card or [compare 4K to 32K contexts in the LM Studio VRAM calculator](https://c3neks-bot.github.io/ai-hardware-optimizer/en-lm-studio.html#compare). Open the full catalog to pick a task and adjust system RAM. The recommendations use estimated memory for one session. Measure speed on your own PC.

| Desktop GPU | Try this comparison |
| --- | --- |
| [RTX 3060 · 8/12 GB](https://c3neks-bot.github.io/ai-hardware-optimizer/en-rtx-3060.html) | Check a 14B model on both versions of the card. |
| [RTX 4060 · 8 GB](https://c3neks-bot.github.io/ai-hardware-optimizer/en-rtx-4060-8gb.html) and [RTX 5060 · 8 GB](https://c3neks-bot.github.io/ai-hardware-optimizer/en-rtx-5060.html) | Compare Qwen3 8B for chat with Qwen2.5 Coder 7B for long files. |
| [RTX 5060 Ti · 8/16 GB](https://c3neks-bot.github.io/ai-hardware-optimizer/en-rtx-5060-ti.html) | See how much space a 32K context leaves on the 16 GB version. |
| [RTX 5070 · 12 GB](https://c3neks-bot.github.io/ai-hardware-optimizer/en-rtx-5070.html) | Compare 14B at 8K with 8B at 32K. |
| [RTX 4090 · 24 GB](https://c3neks-bot.github.io/ai-hardware-optimizer/en-rtx-4090.html) | See how close 32B at 16K comes to the memory limit. |
| [RTX 5090 · 32 GB](https://c3neks-bot.github.io/ai-hardware-optimizer/en-rtx-5090.html) | Compare Q4_K_M and Q5_K_M weights for a 32B model at 32K. |

## Install with Scoop

The project maintains its own [Scoop bucket](./bucket/ai-hardware-optimizer.json). If you already use Scoop on Windows x64, run these commands in PowerShell.

```powershell
scoop bucket add aho https://github.com/c3neks-bot/ai-hardware-optimizer
scoop install aho/ai-hardware-optimizer
```

Open **AI Hardware Optimizer** from the Start menu. This installs the same unsigned English beta as the direct download. Scoop checks the archive against the SHA-256 in the manifest. The app needs .NET Framework 4.8. Use `scoop uninstall ai-hardware-optimizer` to remove it.

## How much time can you save?

At 30 tokens/s, generating 30 replies of 600 tokens each takes 10 minutes. At 36 tokens/s it takes 8 minutes 20 seconds. [Try your own rates](https://c3neks-bot.github.io/ai-hardware-optimizer/en-speed.html#series) or select **Speed → Sequential replies** in 0.5.7. Use **Save TXT** to export results without the input logs or model responses. Estimates exclude loading, prompt processing and pauses.

## Compare Ollama and llama.cpp logs

[Calculate a VRAM reserve for llama.cpp](https://c3neks-bot.github.io/ai-hardware-optimizer/en-llama-cpp.html#reserve) before starting the server. With 7 GiB free and 1.5 GiB set aside for other apps, the model, cache and buffers have about 5.5 GiB to share. Adjust the values and copy the `llama-server` command for your context length.

Open **Speed → Compare sets**. Paste statistics for 3–30 runs on each side. In Ollama, look for `eval rate`. In llama.cpp, use `eval time`. Prompt rates are excluded. Check the sample count **n** before saving the TXT summary. [See the Qwen3 4B retest on RTX 4060](https://c3neks-bot.github.io/ai-hardware-optimizer/en-rtx-4060-ollama-lm-studio.html#retest-057).

## Run a benchmark

[Compare the median speed of several runs](https://c3neks-bot.github.io/ai-hardware-optimizer/en-speed.html#series) in your browser or choose **Speed → Compare sets** in 0.5.7. Enter 3 to 30 rates per set. The [browser calculator also accepts Ollama JSONL](https://c3neks-bot.github.io/ai-hardware-optimizer/en-speed.html#ollama-json). Paste just the final `eval_count` and `eval_duration` values as one JSON object per run.

1. Check the ZIP with `Get-FileHash AI-Hardware-Optimizer-0.5.7-beta-win-x64-en.zip`. The unsigned beta runs on Windows 10 and 11 x64 with .NET Framework 4.8. Keep Windows security protections enabled.
2. Extract both files into a separate folder. Open `AI-Hardware-Optimizer.exe` without administrator rights. You can use the memory calculator and compare profiles with no server running.
3. Save your work. For a live test you need an idle local Ollama or LM Studio server and an installed model. Open **Auto-tune**, select your engine and click **Find models**. Choose a model, then **Start test**. Expect CPU and GPU load for a few minutes.
4. Read the five rounds in order. The app warms up each setting and measures three generations. It repeats the faster candidate and then the original settings. Applying a profile is optional and off by default.

![Auto-tune screen showing the five rounds of an Ollama test](./auto-tune-en.png)

## What changes with 8 GB of VRAM?

[Can Qwen3 8B fit 16K tokens in 8 GB?](https://c3neks-bot.github.io/ai-hardware-optimizer/en-qwen3-8b-8gb-kv-cache.html) Compare F16 and Q8_0 in your browser. The Memory tab in 0.5.7 also lets you try Q8_0 when it would keep the selected context within your VRAM budget. This only changes the estimate.

On one RTX 4060, Qwen3 14B Q4_K_M needed a split between CPU and GPU. With 27 requested GPU layers and a batch of 256 in Ollama, the retest went from 12.70 to 13.11 tokens per second. That saves about 2.46 seconds per 1,000 output tokens at a constant rate. We found no repeatable gain for Qwen3 4B. Results depend on available memory, model, runtime and workload.

The app includes no models or engines. It uses local endpoints and does not upload your reports. The repository distributes the free app, documentation, a Scoop manifest and a [PAD file for download catalogs](./ai-hardware-optimizer.xml). Download the named ZIP under **Assets** for the program.

## Explore the measurements

- [Qwen3 4B vs 14B on an 8 GB RTX 4060](https://c3neks-bot.github.io/ai-hardware-optimizer/en-qwen3-4b-vs-14b.html) Estimate reply time from 120 measurements in Ollama and LM Studio. [Download the eight-run summary as CSV](https://c3neks-bot.github.io/ai-hardware-optimizer/rtx-4060-qwen3-4b-14b.csv).
- [How many LLMs fit in 8, 12, 16 and 24 GB?](https://c3neks-bot.github.io/ai-hardware-optimizer/en-vram-8-12-16-24.html) Change context length and open the matching model list.
- [Running Qwen3 14B on an 8 GB RTX 4060](https://c3neks-bot.github.io/ai-hardware-optimizer/en-qwen3-14b-rtx-4060.html) See 60 readings from a separate manual tuning experiment.
- [Qwen3 4B gained 2.63% with no software update](https://c3neks-bot.github.io/ai-hardware-optimizer/en-qwen3-4b-repeat.html) See how much the baseline moved.
- [Did your local model slow down?](https://c3neks-bot.github.io/ai-hardware-optimizer/en-ollama-lm-studio-slower.html) Compare two sets of three readings in the browser.
- [Would you use local retest history?](https://gitverse.ru/Akateshi/ai-hardware-optimizer/issues/1) The existing poll is in Russian. React with 👍 for a one-time ₽590 purchase per PC, 👀 if the free app is enough, 🎉 if you use another tool or 👎 if you have no use for it. Reactions are public. There are no preorders.

## Русская версия

[Подобрать нейросеть под видеокарту](https://c3neks-bot.github.io/ai-hardware-optimizer/models.html) · [Рассчитать VRAM](https://c3neks-bot.github.io/ai-hardware-optimizer/vram.html) · [Подобрать видеокарту по бюджету](https://c3neks-bot.github.io/ai-hardware-optimizer/gpu-budget.html)

Если `ollama ps` показывает **100% CPU**, [проверьте, видит ли Ollama видеокарту](https://c3neks-bot.github.io/ai-hardware-optimizer/ollama-slow-windows.html). Когда карта заработает, откройте «Автонастройка» → «Как начать» и сравните скорость до и после повторной проверки. [После теста можно проголосовать за историю замеров](https://c3neks-bot.github.io/ai-hardware-optimizer/windows.html#feedback). Реакция на GitVerse публичная. Присылать отчёт не нужно.

Если модель уже на GPU, но ответ приходится долго ждать, [посмотрите, на что Ollama тратит время](https://c3neks-bot.github.io/ai-hardware-optimizer/ollama.html#timings). Вставьте только статистику `--verbose`. В браузере появится сравнение времени загрузки модели, обработки запроса и генерации.

**Бесплатная утилита для Windows 10 и 11 x64.** Проверьте скорость локальной модели в Ollama и LM Studio. Если модель не помещается на видеокарте, сравните, как изменится скорость при переносе разного числа слоёв на GPU.

[Скачать ZIP для Windows x64](https://github.com/c3neks-bot/ai-hardware-optimizer/releases/download/v0.5.7-beta/AI-Hardware-Optimizer-0.5.7-beta-win-x64-ru.zip) · [Релиз и контрольная сумма](https://github.com/c3neks-bot/ai-hardware-optimizer/releases/tag/v0.5.7-beta) · [Инструкция](https://c3neks-bot.github.io/ai-hardware-optimizer/windows.html)

[История цен на видеокарты](https://c3neks-bot.github.io/ai-hardware-optimizer/gpu-price-history.html). Посмотрите декабрьские цены 13 модификаций или выберите ежедневные минимумы в рублях и долларах. Даты без данных обозначены пунктиром.

[Выбрать видеокарту под модель и бюджет](https://c3neks-bot.github.io/ai-hardware-optimizer/gpu-budget.html). Проверьте, как длина контекста влияет на объём памяти и цену. Можно сравнить только свои предложения, в том числе с вторичного рынка.

[RTX 3060 12 ГБ или RTX 5060 8 ГБ для локальных нейросетей?](https://c3neks-bot.github.io/ai-hardware-optimizer/rtx-3060-vs-5060-llm.html) Сравните, сколько памяти останется для Qwen3 и Qwen2.5 Coder. В калькуляторе можно включить ежедневное обновление цен с GitHub. Бюджет и ваши цены остаются в браузере.

[Подобрать модель под свой ПК](https://c3neks-bot.github.io/ai-hardware-optimizer/models.html). Укажите видеокарту, объём ОЗУ и задачу. Сайт покажет расчётный запас памяти и предложит настройки. Если ищете конкретную модель, введите её название.

### Сколько времени можно сэкономить

На 30 ответов по 600 токенов при 30 ток/с уйдёт 10 минут, при 36 ток/с — 8 минут 20 секунд. [Подставьте свои замеры](https://c3neks-bot.github.io/ai-hardware-optimizer/speed.html#series) или выберите «Скорость» → «Ответов подряд». Кнопка «Сохранить TXT» запишет результаты без исходных логов и ответов модели. Оценка не учитывает загрузку, обработку запроса и паузы.

### Как сравнить логи Ollama и llama.cpp

[Рассчитайте запас видеопамяти для llama.cpp](https://c3neks-bot.github.io/ai-hardware-optimizer/llama-cpp.html#reserve) перед запуском сервера. Если свободно 7 ГиБ и вы хотите оставить 1,5 ГиБ для других программ, на модель, кеш и буферы останется около 5,5 ГиБ. Укажите свои значения и скопируйте команду `llama-server` для нужной длины контекста.

Откройте «Скорость» → «Серии замеров». Вставьте в каждое поле статистику 3–30 запусков. Программа извлечёт скорость генерации из строк `eval rate` или `eval time` и пропустит `prompt eval`. Сверьте число замеров **n** перед сохранением TXT. [Повторная проверка Qwen3 4B на RTX 4060](https://c3neks-bot.github.io/ai-hardware-optimizer/rtx-4060-ollama-lm-studio.html#retest-057).

### Как проверить свою модель

1. Сверьте SHA-256 архива. Сборка без цифровой подписи. Оставьте защиту Windows включённой. Распакуйте оба файла в отдельную папку.
2. Запустите `AI-Hardware-Optimizer.exe` без повышения прав. Требуется .NET Framework 4.8.
3. Для теста откройте «Автонастройка», нажмите «Найти модели» и выберите уже установленную локальную модель. Сохраните документы и освободите сервер. Тест нагружает процессор и видеокарту несколько минут.
4. После прогрева утилита измерит скорость три раза для каждого режима, выберет лучший из двух кандидатов и перепроверит его и исходный режим. Сохраните результат в TXT. Применение профиля выключено по умолчанию.

Для теста нужен локальный сервер Ollama на порту 11434 или LM Studio REST v1 на порту 1234. Если сервер требует ключ, оставьте защиту включённой. Авторизация пока не поддерживается. Для подбора слоёв нужна одна видеокарта NVIDIA с NVML. В LM Studio дополнительно нужны lms и одиночный GGUF в стандартной папке.

Без сервера можно оценить расход видеопамяти по заголовку своего файла GGUF, сравнить квантования и посчитать время генерации. Модели и движки в архив не входят. Программа не отправляет отчёты разработчику.

### Калькуляторы и примеры

- [Сравнить медианы скорости до и после настройки](https://c3neks-bot.github.io/ai-hardware-optimizer/speed.html#series). В 0.5.7 откройте «Скорость» → «Серии замеров». В [веб-калькуляторе можно сравнить JSONL из Ollama](https://c3neks-bot.github.io/ai-hardware-optimizer/speed.html#ollama-json). Вставьте по одному итоговому объекту JSON с полями `eval_count` и `eval_duration` на строку.

- [Калькулятор VRAM для LM Studio](https://c3neks-bot.github.io/ai-hardware-optimizer/lm-studio.html#compare). Сравните окна от 4K до 32K для 20 моделей и поделитесь ссылкой на расчёт.
- [Как сохранить контекст 16K у Qwen3 8B на 8 ГБ](https://c3neks-bot.github.io/ai-hardware-optimizer/qwen3-8b-8gb-kv-cache.html). Сравните кэш F16 и Q8_0. В версии 0.5.7 это можно сделать на вкладке «Память» без изменения настроек движка.

- [Qwen3 4B и 14B на RTX 4060 с 8 ГБ памяти](https://c3neks-bot.github.io/ai-hardware-optimizer/qwen3-4b-vs-14b.html) Рассчитайте время ответа по результатам 120 замеров в двух движках. [Скачать сводку по восьми запускам в CSV](https://c3neks-bot.github.io/ai-hardware-optimizer/rtx-4060-qwen3-4b-14b.csv).
- [Сколько видеопамяти нужно для GGUF](https://c3neks-bot.github.io/ai-hardware-optimizer/vram.html)
- [Модели для RTX 4060 с 8 ГБ](https://c3neks-bot.github.io/ai-hardware-optimizer/rtx-4060-8gb.html)
- [Qwen3 14B на RTX 4060. Результаты замеров версии 0.4](https://c3neks-bot.github.io/ai-hardware-optimizer/ollama-lm-studio-speed.html)
- [Сравнить по три замера после обновления движка](https://c3neks-bot.github.io/ai-hardware-optimizer/ollama-lm-studio-slower.html)
- [Голосование о повторной проверке с историей](https://gitverse.ru/Akateshi/ai-hardware-optimizer/issues/1)
