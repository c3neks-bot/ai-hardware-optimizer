# AI Hardware Optimizer · Privacy Policy

Windows x64 · Free 0.5.0-beta · Publisher [c3neks-bot](https://github.com/c3neks-bot) · 2027-01-02

[По-русски](#ru)

This policy covers the [Windows package submitted to WinGet](https://github.com/c3neks-bot/ai-hardware-optimizer/releases/tag/v0.5.0-beta). The desktop app works without an account. It has no built-in analytics or automatic reporting to the publisher.

### What happens on your PC

- **Memory estimates.** You can enter memory values or ask the app to detect the graphics adapter and installed RAM. It uses the adapter name, video memory and RAM to estimate capacity. For a selected GGUF file, the app reads its name, size and header metadata locally.
- **Model selection and benchmarks.** When you look for models or start a test, the app contacts Ollama at `127.0.0.1:11434` or LM Studio at `127.0.0.1:1234`. It reads model names, metadata and load status. It sends model identifiers, load or unload commands, settings and a built-in request to list integers. It processes the replies, token counts and timings to compare settings. The app does not read your chat history. The README suggestion to send a short prompt is a separate manual check in your own chat client.
- **GPU layer tuning.** The app checks available memory and NVIDIA GPU load locally. With LM Studio, it also uses the Windows profile path to locate the installed `lms` tool and model files, inspect metadata and load models. It does not upload model files or reports to the publisher.

### What stays after a test

The app keeps working results in memory during the session. If you save a TXT report, it can include the model or file name, hardware and memory details, benchmark prompt, settings and measurements. You choose the destination and can delete the file there. Review it before sharing. A synced folder may copy it to your storage provider.

Applying settings is optional. You can apply them manually or opt into automatic application before a test. An Ollama profile named `aho-local-…` remains until you remove it in Ollama. An LM Studio instance can be unloaded in LM Studio. Removing the app does not delete separately saved reports or engine data.

### Other software and support

The desktop app sends its direct HTTP requests to the local addresses above. Your engine, its tools and any remote backend you configure control their own logging, retention and network activity. Use a trusted local model and review your engine settings. GitHub handles visits and downloads under its [privacy statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement).

For questions, use [project issues](https://github.com/c3neks-bot/ai-hardware-optimizer/issues). Issues are public. Do not include personal details, private paths, prompts, keys or raw logs.

<a id="ru"></a>

## Политика конфиденциальности AI Hardware Optimizer

Windows x64 · Бесплатная версия 0.5.0-beta · Издатель [c3neks-bot](https://github.com/c3neks-bot) · 2 января 2027 года

Политика относится к [сборке Windows, заявленной в WinGet](https://github.com/c3neks-bot/ai-hardware-optimizer/releases/tag/v0.5.0-beta). Учётная запись не требуется. В приложении нет встроенной аналитики и автоматической отправки отчётов издателю.

### Что происходит на компьютере

- **Расчёт памяти.** Объём памяти можно ввести вручную или запустить определение видеокарты и ОЗУ. Для оценки используются название адаптера, объём видеопамяти и ОЗУ. У выбранного файла GGUF программа локально читает имя, размер и данные заголовка.
- **Поиск моделей и тест скорости.** По вашей команде программа обращается к Ollama на `127.0.0.1:11434` или LM Studio на `127.0.0.1:1234`. Она получает имена моделей, их параметры и состояние загрузки. Движку передаются идентификаторы моделей, команды загрузки и выгрузки, настройки и встроенная просьба перечислить числа. Для сравнения режимов программа обрабатывает ответы, количество токенов и время выполнения. Историю чатов она не читает. Короткий запрос из инструкции README пользователь вводит самостоятельно в своём чате для отдельной проверки.
- **Подбор слоёв.** Программа проверяет доступную память и нагрузку на видеокарту NVIDIA. Для LM Studio она также использует путь к профилю Windows, чтобы найти утилиту `lms` и файлы моделей, прочитать параметры и загрузить модель. Файлы моделей и отчёты издателю не передаются.

### Что остаётся после теста

Во время сеанса программа держит результаты в памяти. Если вы сохраняете отчёт TXT, в него могут попасть имя модели или файла, сведения об оборудовании и памяти, тестовый запрос, настройки и результаты. Вы выбираете папку и можете удалить файл из неё. Перед публикацией проверьте содержимое. Если папка синхронизируется, копия может попасть в облачное хранилище.

Настройки применяются вручную или автоматически, если вы включили эту опцию перед тестом. Отдельный профиль `aho-local-…` хранится до удаления в Ollama. Загруженный экземпляр LM Studio можно выгрузить в самом движке. Удаление программы оставляет отдельно сохранённые отчёты и данные движков на месте.

### Другие программы и вопросы

Собственные HTTP-запросы приложение направляет по указанным выше локальным адресам. Журналы, сроки хранения и сетевые соединения движка, его утилит и подключённых вами удалённых сервисов зависят от их настроек. Используйте доверенную локальную модель. При посещении GitHub и скачивании файлов действует [политика GitHub](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement).

Задать вопрос можно в [разделе Issues](https://github.com/c3neks-bot/ai-hardware-optimizer/issues). Он публичный. Не размещайте там персональные данные, пути к личным папкам, запросы, ключи и исходные журналы.
