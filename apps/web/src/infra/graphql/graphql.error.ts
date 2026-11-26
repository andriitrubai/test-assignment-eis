import { CombinedGraphQLErrors, ServerError, ServerParseError } from "@apollo/client/errors";

export type GraphqlErrorKind = "graphql" | "http" | "network" | "unknown";

export type GraphqlErrorOptions = { cause?: unknown; status?: number };

export class GraphqlError extends Error {
  readonly kind: GraphqlErrorKind;

  readonly status: number | undefined;

  constructor(kind: GraphqlErrorKind, message: string, options: GraphqlErrorOptions = {}) {
    super(message, { cause: options.cause });
    this.name = "GraphqlError";
    this.kind = kind;
    this.status = options.status;
  }
}

const readErrorMessages = (bodyText: string): string => {
  try {
    const body: unknown = JSON.parse(bodyText);

    if (typeof body !== "object" || body === null || !("errors" in body) || !Array.isArray(body.errors)) {
      return "";
    }

    return body.errors
      .map((item: unknown) => (typeof item === "object" && item !== null && "message" in item ? item.message : null))
      .filter((message): message is string => typeof message === "string")
      .join("; ");
  } catch {
    return "";
  }
};

export const toGraphqlError = (error: unknown): GraphqlError => {
  if (error instanceof GraphqlError) {
    return error;
  }

  if (CombinedGraphQLErrors.is(error)) {
    return new GraphqlError("graphql", error.message, { cause: error });
  }

  if (ServerError.is(error) || ServerParseError.is(error)) {
    const details = readErrorMessages(error.bodyText);
    const summary = `The GraphQL server answered ${error.statusCode}`;

    return new GraphqlError("http", details === "" ? summary : `${summary}: ${details}`, {
      cause: error,
      status: error.statusCode,
    });
  }

  if (error instanceof Error) {
    return new GraphqlError("network", error.message, { cause: error });
  }

  return new GraphqlError("unknown", "The GraphQL request failed", { cause: error });
};
