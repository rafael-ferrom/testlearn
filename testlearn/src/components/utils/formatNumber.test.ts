import { describe, expect, it } from "vitest";
import { formatNumber } from "./formatNumber";

describe('Format function', () => {
    it('need return a number if the input be less than 1000', () => {
        expect(formatNumber(500)).toBe("500")
    })
    it('need return a number with K if the number is bigger than 1000 and less than 1000000', () => {
        expect(formatNumber(1200)).toBe("1.2K")
    })
    it('need return a number with M if the number is bigger than 1000000', () => {
        expect(formatNumber(2800000)).toBe("2.8M")
    })
})