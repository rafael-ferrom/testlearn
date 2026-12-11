import { logRoles, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import SearchBar from "./SearchBar";
import userEvent from "@testing-library/user-event"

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

describe('Searchbar events', () => {
    it('Update input',async () => {
        const user = userEvent.setup()
        render(<SearchBar loading={false} onSearch={vi.fn()}/>)

        await user.type(screen.getByRole("textbox",{
            name: /github username/i,
        }),"rafael-ferrom"
    )
     expect(screen.getByRole("textbox", {
            name: /github username/i,
        })
    ).toHaveValue("rafael-ferrom")
    })

    it('Calls onSearch function when form is submitted', async () => {
        const onSearch = vi.fn()
        const user = userEvent.setup()
        render(<SearchBar loading={false} onSearch={onSearch}/>)
        await user.type(screen.getByRole("textbox", {
            name: /github username/i
        }),
        "rafael-ferrom",
        )
        await user.click(screen.getByRole("button", {
            name: /search/i
        }))

        expect(onSearch).toHaveBeenCalledWith("rafael-ferrom")
        expect(onSearch).toHaveBeenCalledTimes(1)

    })
})