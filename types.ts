export enum ScenarioType {
  LAPTOP = 'Laptop',
  STATIONERY = 'Stationery/Notebooks',
  CONSOLE_CASE = 'Game Console Case',
  INSULATED_CUP = 'Insulated Cup/Tumbler'
}

export interface GeneratedImage {
  id: string;
  url: string;
  scenario: ScenarioType;
  promptUsed: string;
  createdAt: number;
}

export interface GenerationRequest {
  imageFile: File;
  scenario: ScenarioType;
  customPrompt: string;
}
