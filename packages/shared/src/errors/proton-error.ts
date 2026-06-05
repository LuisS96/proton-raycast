export class ProtonError extends Error {
  readonly code: string;
  readonly userMessage: string;

  constructor(code: string, userMessage: string, cause?: unknown) {
    super(userMessage);
    this.name = "ProtonError";
    this.code = code;
    this.userMessage = userMessage;
    if (cause instanceof Error) {
      this.cause = cause;
    }
  }
}

export class BridgeNotRunningError extends ProtonError {
  constructor(host: string, port: number) {
    super(
      "BRIDGE_NOT_RUNNING",
      `Proton Mail Bridge is not reachable at ${host}:${port}. Open Bridge and ensure it is running.`,
    );
    this.name = "BridgeNotRunningError";
  }
}

export class CliNotFoundError extends ProtonError {
  constructor(path: string) {
    super("CLI_NOT_FOUND", `pass-cli not found at "${path}". Install pass-cli and set the path in preferences.`);
    this.name = "CliNotFoundError";
  }
}

export class CliExecutionError extends ProtonError {
  constructor(message: string, cause?: unknown) {
    super("CLI_EXECUTION_ERROR", message, cause);
    this.name = "CliExecutionError";
  }
}

export class ParseError extends ProtonError {
  constructor(context: string, cause?: unknown) {
    super("PARSE_ERROR", `Failed to parse ${context}.`, cause);
    this.name = "ParseError";
  }
}

export function normalizeError(error: unknown): ProtonError {
  if (error instanceof ProtonError) {
    return error;
  }

  if (error instanceof Error) {
    if (error.message.includes("ENOENT")) {
      return new CliNotFoundError("pass-cli");
    }
    return new ProtonError("UNKNOWN", error.message, error);
  }

  return new ProtonError("UNKNOWN", "An unexpected error occurred.");
}
