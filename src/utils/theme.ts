"use client";

import { createContext } from "react";
import type { Theme } from "./constants";

export const ThemeContext = createContext<Theme>("light");
