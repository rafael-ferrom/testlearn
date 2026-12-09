import { logRoles, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import SearchBar from "./SearchBar";

describe('Searchbar', () => {
    it('Renders input', () => {
        const {container} = render(<SearchBar loading={false} onSearch={vi.fn()}/>)
        logRoles(container)
        expect(screen.getByRole("textbox", {
            name: /github username/i,
        })
    ).toBeInTheDocument()
    })
    it('Renders search button', () => {
        render(<SearchBar loading={false} onSearch={vi.fn()}/>)
        expect(screen.getByRole("button", {
            name: /search/i,
        }))
    })
})