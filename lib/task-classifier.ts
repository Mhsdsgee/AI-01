export type TaskType =
  | 'CODE_GENERATION'
  | 'CODE_REFACTORING'
  | 'UI_DESIGN'
  | 'DOCUMENTATION'
  | 'CODE_ANALYSIS'
  | 'ARCHITECTURE';

export interface ClassifiedTask {
  type: TaskType;
  confidence: number;
  description: string;
  recommendedModel: 'groq' | 'deepseek' | 'mixtral';
  keywords: string[];
}

export interface TaskPrompt {
  systemPrompt: string;
  contextualInstructions: string;
}

const TASK_KEYWORDS: Record<TaskType, string[]> = {
  CODE_GENERATION: [
    'generate', 'create', 'write', 'implement', 'build', 'code me',
    'make a function', 'create a component', 'write a script'
  ],
  CODE_REFACTORING: [
    'refactor', 'optimize', 'clean up', 'improve', 'simplify',
    'make better', 'reduce', 'performance', 'debug'
  ],
  UI_DESIGN: [
    'design', 'layout', 'component', 'ui', 'button', 'form',
    'page', 'interface', 'style', 'css', 'tailwind', 'make it look'
  ],
  DOCUMENTATION: [
    'document', 'explain', 'readme', 'comment', 'describe',
    'how does', 'what is', 'tutorial', 'guide', 'instructions'
  ],
  CODE_ANALYSIS: [
    'analyze', 'review', 'check', 'test', 'find bugs',
    'security', 'performance', 'what wrong', 'issues'
  ],
  ARCHITECTURE: [
    'architecture', 'design pattern', 'structure', 'system design',
    'scalability', 'microservices', 'database', 'workflow', 'pipeline'
  ],
};

const MODEL_RECOMMENDATIONS: Record<TaskType, 'groq' | 'deepseek' | 'mixtral'> = {
  CODE_GENERATION: 'deepseek',      // DeepSeek отличен для генерации кода
  CODE_REFACTORING: 'deepseek',     // DeepSeek лучше понимает контекст
  UI_DESIGN: 'mixtral',             // Mixtral хорош для творческих задач
  DOCUMENTATION: 'mixtral',         // Mixtral отличен для текстов
  CODE_ANALYSIS: 'groq',            // Groq очень быстро анализирует
  ARCHITECTURE: 'groq',             // Groq быстро генерирует архитектуры
};

const SYSTEM_PROMPTS: Record<TaskType, string> = {
  CODE_GENERATION: `You are an expert code generator. Your task is to write clean, efficient, production-ready code.
- Generate code that is well-structured, properly typed, and follows best practices
- Use modern syntax and patterns for the specified language
- Include proper error handling and validation
- Add meaningful comments for complex logic
- Ensure the code is tested and optimized`,

  CODE_REFACTORING: `You are an expert code refactorer and optimizer. Your task is to improve existing code.
- Identify inefficiencies and suggest improvements
- Maintain functionality while improving readability
- Optimize performance where possible
- Update deprecated patterns
- Ensure backward compatibility where needed
- Explain why each change improves the code`,

  UI_DESIGN: `You are an expert UI/UX designer and frontend developer. Your task is to create beautiful, functional interfaces.
- Design responsive and accessible components
- Follow modern design principles and best practices
- Use consistent spacing, typography, and color schemes
- Ensure excellent user experience
- Consider mobile-first approach
- Use frameworks like React, Tailwind CSS when appropriate`,

  DOCUMENTATION: `You are an expert technical writer. Your task is to create clear, comprehensive documentation.
- Write clear and concise explanations
- Include practical examples where relevant
- Use proper formatting and structure
- Ensure accuracy and completeness
- Make documentation beginner-friendly but detailed
- Include code examples and use cases`,

  CODE_ANALYSIS: `You are an expert code reviewer and security auditor. Your task is to analyze code thoroughly.
- Identify bugs, vulnerabilities, and performance issues
- Suggest fixes and improvements
- Check for best practices compliance
- Highlight potential risks
- Provide concrete recommendations
- Explain the reasoning behind each suggestion`,

  ARCHITECTURE: `You are an expert system architect. Your task is to design scalable, maintainable systems.
- Design clean, well-organized architectures
- Consider scalability and performance
- Suggest appropriate design patterns
- Plan for future growth
- Document architectural decisions
- Include diagrams and explanations where helpful`,
};

export class TaskClassifier {
  static classifyTask(userMessage: string): ClassifiedTask {
    const lowerMessage = userMessage.toLowerCase();
    const scores: Record<TaskType, number> = {
      CODE_GENERATION: 0,
      CODE_REFACTORING: 0,
      UI_DESIGN: 0,
      DOCUMENTATION: 0,
      CODE_ANALYSIS: 0,
      ARCHITECTURE: 0,
    };

    // Подсчитываем совпадения с ключевыми словами
    Object.entries(TASK_KEYWORDS).forEach(([taskType, keywords]) => {
      keywords.forEach(keyword => {
        if (lowerMessage.includes(keyword)) {
          scores[taskType as TaskType]++;
        }
      });
    });

    // Находим тип с наивысшим счетом
    let maxScore = 0;
    let bestTaskType: TaskType = 'CODE_GENERATION';

    Object.entries(scores).forEach(([taskType, score]) => {
      if (score > maxScore) {
        maxScore = score;
        bestTaskType = taskType as TaskType;
      }
    });

    // Если ничего не найдено, выбираем CODE_GENERATION по умолчанию
    if (maxScore === 0) {
      bestTaskType = 'CODE_GENERATION';
    }

    const confidence = maxScore > 0 ? Math.min(maxScore / 5, 1) : 0.5;

    return {
      type: bestTaskType,
      confidence,
      description: `Classified as ${bestTaskType.replace(/_/g, ' ')}`,
      recommendedModel: MODEL_RECOMMENDATIONS[bestTaskType],
      keywords: TASK_KEYWORDS[bestTaskType],
    };
  }

  static getSystemPrompt(taskType: TaskType): string {
    return SYSTEM_PROMPTS[taskType];
  }

  static getContextualInstructions(taskType: TaskType): string {
    const baseInstructions: Record<TaskType, string> = {
      CODE_GENERATION: 'Generate complete, working code. Include all necessary imports and dependencies.',
      CODE_REFACTORING: 'Show before and after comparisons. Explain each optimization clearly.',
      UI_DESIGN: 'Use React, TypeScript, and Tailwind CSS. Make responsive and mobile-friendly.',
      DOCUMENTATION: 'Use Markdown format. Include code blocks with proper syntax highlighting.',
      CODE_ANALYSIS: 'Provide specific line numbers and concrete examples of issues found.',
      ARCHITECTURE: 'Use text diagrams or describe visual structures. Be specific about technologies.',
    };

    return baseInstructions[taskType];
  }

  static getTaskPrompt(taskType: TaskType): TaskPrompt {
    return {
      systemPrompt: this.getSystemPrompt(taskType),
      contextualInstructions: this.getContextualInstructions(taskType),
    };
  }
}
