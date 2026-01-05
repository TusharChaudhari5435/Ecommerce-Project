import {it,expect,describe} from "vitest";
import {FormatMoney} from "./money.js";

describe("FormatMoney",()=>{
it("format 1999 cents to $19.99", () => {
    expect(FormatMoney(1999)).toBe("$19.99");
});

it("expect 2 decimals",()=>{
    expect(FormatMoney(500)).toBe("$5.00");
    expect(FormatMoney(0)).toBe("$0.00");
});

it("negative number formatmoney",()=>{
    expect(FormatMoney(-999)).toBe("-$9.99");
})
});