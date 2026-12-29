# AI Hardware Optimizer

**Бесплатная утилита для Windows 10 и 11 x64.** Проверьте скорость локальной модели в Ollama и LM Studio. Если модель не помещается на видеокарте, сравните, как изменится скорость при переносе разного числа слоёв на GPU.

[Скачать ZIP для Windows x64](https://github.com/c3neks-bot/ai-hardware-optimizer/releases/download/v0.5.0-beta/AI-Hardware-Optimizer-0.5.0-beta-win-x64.zip) · [Релиз и контрольная сумма](https://github.com/c3neks-bot/ai-hardware-optimizer/releases/tag/v0.5.0-beta) · [Инструкция](https://akateshi.gitverse.site/ai-hardware-optimizer/windows.html)

## Как проверить свою модель

1. Сверьте SHA-256 архива. Сборка без цифровой подписи. Оставьте защиту Windows включённой. Распакуйте оба файла в отдельную папку.
2. Запустите `AI-Hardware-Optimizer.exe` без повышения прав. Требуется .NET Framework 4.8.
3. Для теста откройте «Автонастройка», нажмите «Найти модели» и выберите уже установленную локальную модель. Сохраните документы и освободите сервер. Тест нагружает процессор и видеокарту несколько минут.
4. После прогрева утилита измерит скорость три раза для каждого режима, выберет лучший из двух кандидатов и перепроверит его и исходный режим. Сохраните результат в TXT. Применение профиля выключено по умолчанию.

Для теста нужен локальный сервер Ollama на порту 11434 или LM Studio REST v1 на порту 1234. Если сервер требует ключ, оставьте защиту включённой. Авторизация пока не поддерживается. Для подбора слоёв нужна одна видеокарта NVIDIA с NVML. В LM Studio дополнительно нужны lms и одиночный GGUF в стандартной папке.

Без сервера можно оценить расход видеопамяти по заголовку своего файла GGUF, сравнить квантования и посчитать время генерации. Модели и движки в архив не входят. Программа не отправляет отчёты разработчику.

## Калькуляторы и примеры

- [Сколько видеопамяти нужно для GGUF](https://akateshi.gitverse.site/ai-hardware-optimizer/vram.html)
- [Модели для RTX 4060 с 8 ГБ](https://akateshi.gitverse.site/ai-hardware-optimizer/rtx-4060-8gb.html)
- [Qwen3 14B на RTX 4060. Результаты замеров версии 0.4](https://akateshi.gitverse.site/ai-hardware-optimizer/ollama-lm-studio-speed.html)
- [Сравнить по три замера после обновления движка](https://akateshi.gitverse.site/ai-hardware-optimizer/ollama-lm-studio-slower.html)
- [Голосование о повторной проверке с историей](https://gitverse.ru/Akateshi/ai-hardware-optimizer/issues/1)

## English

Free portable Windows x64 utility for benchmarking local LLMs in Ollama and LM Studio. Compare GPU layer settings, estimate GGUF memory requirements and export plain-text results. **Russian interface only.** Requires .NET Framework 4.8. The beta is unsigned. Verify the archive hash before extraction. No models or inference engines are bundled. This repository distributes Windows binaries and documentation.
