import { inject } from "vitest";
import { page } from "vitest/browser";

const { width, height } = inject("viewport");
const resize = page.viewport.bind(page);

page.viewport = () => resize(width, height);
