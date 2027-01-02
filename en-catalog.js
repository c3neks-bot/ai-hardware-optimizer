const models = [
 {
  "id": "Qwen/Qwen3-8B",
  "name": "Qwen3 8B",
  "logo": "qwen",
  "task": "General",
  "layers": 36,
  "heads": 8,
  "dim": 128,
  "ctx": 40960,
  "file": "unsloth/Qwen3-8B-GGUF",
  "sizes": {
   "Q4_K_M": 5027784512,
   "Q5_K_M": 5851113280,
   "Q8_0": 8709519168
  }
 },
 {
  "id": "deepseek-ai/DeepSeek-R1-Distill-Qwen-7B",
  "name": "DeepSeek R1 7B",
  "logo": "deepseek",
  "task": "Reasoning",
  "layers": 28,
  "heads": 4,
  "dim": 128,
  "ctx": 131072,
  "file": "bartowski/DeepSeek-R1-Distill-Qwen-7B-GGUF",
  "sizes": {
   "Q4_K_M": 4683073504,
   "Q5_K_M": 5444831200,
   "Q8_0": 8098525152
  }
 },
 {
  "id": "mistralai/Mistral-7B-Instruct-v0.3",
  "name": "Mistral 7B",
  "logo": "mistral",
  "task": "Chat",
  "layers": 32,
  "heads": 8,
  "dim": 128,
  "ctx": 32768,
  "file": "bartowski/Mistral-7B-Instruct-v0.3-GGUF",
  "sizes": {
   "Q4_K_M": 4372812000,
   "Q5_K_M": 5136175328,
   "Q8_0": 7702565088
  }
 },
 {
  "id": "Qwen/Qwen2.5-Coder-7B-Instruct",
  "name": "Qwen2.5 Coder 7B",
  "logo": "qwen",
  "task": "Code",
  "layers": 28,
  "heads": 4,
  "dim": 128,
  "ctx": 32768,
  "file": "bartowski/Qwen2.5-Coder-7B-Instruct-GGUF",
  "sizes": {
   "Q4_K_M": 4683074336,
   "Q5_K_M": 5444832032,
   "Q8_0": 8098525984
  }
 },
 {
  "id": "Qwen/Qwen3-4B",
  "name": "Qwen3 4B",
  "logo": "qwen",
  "task": "General",
  "layers": 36,
  "heads": 8,
  "dim": 128,
  "ctx": 40960,
  "file": "unsloth/Qwen3-4B-GGUF",
  "sizes": {
   "Q4_K_M": 2497281312,
   "Q5_K_M": 2889514272,
   "Q8_0": 4280405792
  }
 },
 {
  "id": "mistralai/Mistral-Nemo-Instruct-2407",
  "name": "Mistral Nemo 12B",
  "logo": "mistral",
  "task": "Chat",
  "layers": 40,
  "heads": 8,
  "dim": 128,
  "ctx": 131072,
  "file": "bartowski/Mistral-Nemo-Instruct-2407-GGUF",
  "sizes": {
   "Q4_K_M": 7477208192,
   "Q5_K_M": 8727635072,
   "Q8_0": 13022372992
  }
 },
 {
  "id": "microsoft/phi-4",
  "name": "Phi-4 14B",
  "logo": "microsoft",
  "task": "Reasoning",
  "layers": 40,
  "heads": 10,
  "dim": 128,
  "ctx": 16384,
  "file": "bartowski/phi-4-GGUF",
  "sizes": {
   "Q4_K_M": 9053114816,
   "Q5_K_M": 10604188096,
   "Q8_0": 15580500416
  }
 },
 {
  "id": "Qwen/Qwen3-14B",
  "name": "Qwen3 14B",
  "logo": "qwen",
  "task": "General",
  "layers": 40,
  "heads": 8,
  "dim": 128,
  "ctx": 40960,
  "file": "unsloth/Qwen3-14B-GGUF",
  "sizes": {
   "Q4_K_M": 9001753984,
   "Q5_K_M": 10514570624,
   "Q8_0": 15698534784
  }
 },
 {
  "id": "deepseek-ai/DeepSeek-R1-Distill-Qwen-1.5B",
  "name": "DeepSeek R1 1.5B",
  "logo": "deepseek",
  "task": "Reasoning",
  "layers": 28,
  "heads": 2,
  "dim": 128,
  "ctx": 131072,
  "file": "bartowski/DeepSeek-R1-Distill-Qwen-1.5B-GGUF",
  "sizes": {
   "Q4_K_M": 1117320800,
   "Q5_K_M": 1285494368,
   "Q8_0": 1894532192
  }
 },
 {
  "id": "Qwen/Qwen2.5-Coder-3B-Instruct",
  "name": "Qwen2.5 Coder 3B",
  "logo": "qwen",
  "task": "Code",
  "layers": 36,
  "heads": 2,
  "dim": 128,
  "ctx": 32768,
  "file": "bartowski/Qwen2.5-Coder-3B-Instruct-GGUF",
  "sizes": {
   "Q4_K_M": 1929903360,
   "Q5_K_M": 2224815360,
   "Q8_0": 3285476608
  }
 },
 {
  "id": "deepseek-ai/DeepSeek-R1-Distill-Qwen-14B",
  "name": "DeepSeek R1 14B",
  "logo": "deepseek",
  "task": "Reasoning",
  "layers": 48,
  "heads": 8,
  "dim": 128,
  "ctx": 131072,
  "file": "bartowski/DeepSeek-R1-Distill-Qwen-14B-GGUF",
  "sizes": {
   "Q4_K_M": 8988110240,
   "Q5_K_M": 10508873120,
   "Q8_0": 15701597600
  }
 },
 {
  "id": "Qwen/Qwen3-0.6B",
  "name": "Qwen3 0.6B",
  "logo": "qwen",
  "task": "General",
  "layers": 28,
  "heads": 8,
  "dim": 128,
  "ctx": 40960,
  "file": "unsloth/Qwen3-0.6B-GGUF",
  "sizes": {
   "Q4_K_M": 396705472,
   "Q5_K_M": 444415680,
   "Q8_0": 639447744
  }
 },
 {
  "id": "Qwen/Qwen3-1.7B",
  "name": "Qwen3 1.7B",
  "logo": "qwen",
  "task": "General",
  "layers": 28,
  "heads": 8,
  "dim": 128,
  "ctx": 40960,
  "file": "unsloth/Qwen3-1.7B-GGUF",
  "sizes": {
   "Q4_K_M": 1107409472,
   "Q5_K_M": 1257880128,
   "Q8_0": 1834426944
  }
 },
 {
  "id": "Qwen/Qwen2.5-Coder-1.5B-Instruct",
  "name": "Qwen2.5 Coder 1.5B",
  "logo": "qwen",
  "task": "Code",
  "layers": 28,
  "heads": 2,
  "dim": 128,
  "ctx": 32768,
  "file": "bartowski/Qwen2.5-Coder-1.5B-Instruct-GGUF",
  "sizes": {
   "Q4_K_M": 986048800,
   "Q5_K_M": 1125050656,
   "Q8_0": 1646573344
  }
 },
 {
  "id": "Qwen/Qwen2.5-Coder-14B-Instruct",
  "name": "Qwen2.5 Coder 14B",
  "logo": "qwen",
  "task": "Code",
  "layers": 48,
  "heads": 8,
  "dim": 128,
  "ctx": 32768,
  "file": "bartowski/Qwen2.5-Coder-14B-Instruct-GGUF",
  "sizes": {
   "Q4_K_M": 8988111072,
   "Q5_K_M": 10508873952,
   "Q8_0": 15701598432
  }
 },
 {
  "id": "HuggingFaceTB/SmolLM2-1.7B-Instruct",
  "name": "SmolLM2 1.7B",
  "logo": "huggingface",
  "task": "Chat",
  "layers": 24,
  "heads": 32,
  "dim": 64,
  "ctx": 8192,
  "file": "bartowski/SmolLM2-1.7B-Instruct-GGUF",
  "sizes": {
   "Q4_K_M": 1055609824,
   "Q5_K_M": 1225479136,
   "Q8_0": 1820414944
  }
 },
 {
  "id": "HuggingFaceTB/SmolLM2-360M-Instruct",
  "name": "SmolLM2 360M",
  "logo": "huggingface",
  "task": "Chat",
  "layers": 32,
  "heads": 5,
  "dim": 64,
  "ctx": 8192,
  "file": "bartowski/SmolLM2-360M-Instruct-GGUF",
  "sizes": {
   "Q4_K_M": 270590880,
   "Q5_K_M": 289944480,
   "Q8_0": 386405280
  }
 },
 {
  "id": "Qwen/Qwen3-32B",
  "name": "Qwen3 32B",
  "logo": "qwen",
  "task": "General",
  "layers": 64,
  "heads": 8,
  "dim": 128,
  "ctx": 40960,
  "file": "unsloth/Qwen3-32B-GGUF",
  "sizes": {
   "Q4_K_M": 19762150048,
   "Q5_K_M": 23214832288,
   "Q8_0": 34817719968
  }
 },
 {
  "id": "Qwen/Qwen2.5-Coder-32B-Instruct",
  "name": "Qwen2.5 Coder 32B",
  "logo": "qwen",
  "task": "Code",
  "layers": 64,
  "heads": 8,
  "dim": 128,
  "ctx": 32768,
  "file": "bartowski/Qwen2.5-Coder-32B-Instruct-GGUF",
  "sizes": {
   "Q4_K_M": 19851336672,
   "Q5_K_M": 23262157792,
   "Q8_0": 34820885184
  }
 },
 {
  "id": "deepseek-ai/DeepSeek-R1-Distill-Qwen-32B",
  "name": "DeepSeek R1 32B",
  "logo": "deepseek",
  "task": "Reasoning",
  "layers": 64,
  "heads": 8,
  "dim": 128,
  "ctx": 131072,
  "file": "bartowski/DeepSeek-R1-Distill-Qwen-32B-GGUF",
  "sizes": {
   "Q4_K_M": 19851335840,
   "Q5_K_M": 23262156960,
   "Q8_0": 34820884352
  }
 }
];
