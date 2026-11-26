import { CombinedGraphQLErrors, ServerError } from "@apollo/client/errors";
import { describe, expect, it } from "vitest";

import { GraphqlError, toGraphqlError } from "./graphql.error";

describe("toGraphqlError", () => {
  it("returns a GraphqlError as is", () => {
    const error = new GraphqlError("unknown", "message");

    expect(toGraphqlError(error)).toBe(error);
  });

  it("maps GraphQL errors of a response", () => {
    const cause = new CombinedGraphQLErrors({ errors: [{ message: "Field is not allowed" }] });
    const error = toGraphqlError(cause);

    expect(error.kind).toBe("graphql");
    expect(error.message).toContain("Field is not allowed");
    expect(error.cause).toBe(cause);
  });

  it("maps a non-2xx response with its status", () => {
    const cause = new ServerError("Forbidden", { response: new Response(null, { status: 403 }), bodyText: "" });
    const error = toGraphqlError(cause);

    expect(error.kind).toBe("http");
    expect(error.status).toBe(403);
  });

  it("adds the GraphQL messages of a non-2xx response body", () => {
    const bodyText = JSON.stringify({ errors: [{ message: "Cannot query field" }, { message: "Second" }] });
    const cause = new ServerError("Bad Request", { response: new Response(null, { status: 400 }), bodyText });

    expect(toGraphqlError(cause).message).toBe("The GraphQL server answered 400: Cannot query field; Second");
  });

  it("keeps the summary for a body that is not JSON", () => {
    const cause = new ServerError("Bad Gateway", { response: new Response(null, { status: 502 }), bodyText: "<html>" });

    expect(toGraphqlError(cause).message).toBe("The GraphQL server answered 502");
  });

  it("maps any other Error to a network error", () => {
    const error = toGraphqlError(new TypeError("fetch failed"));

    expect(error.kind).toBe("network");
    expect(error.message).toBe("fetch failed");
  });

  it("maps a thrown non-error value", () => {
    expect(toGraphqlError("boom").kind).toBe("unknown");
  });
});
