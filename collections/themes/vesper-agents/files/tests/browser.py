"""Optional real-browser regression checks; no backend required."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright, expect

URL = Path(__file__).resolve().parents[1].joinpath("prototype.html").as_uri()

def run():
    with sync_playwright() as p:
        opts = {"headless": True}
        if os.getenv("CHROMIUM_EXECUTABLE"):
            opts["executable_path"] = os.environ["CHROMIUM_EXECUTABLE"]
        browser = p.chromium.launch(**opts)
        page = browser.new_page(viewport={"width": 1440, "height": 900}, reduced_motion="reduce")
        errors = []
        page.on("pageerror", lambda exc: errors.append(str(exc)))
        page.goto(URL)
        expect(page.locator("#decisionCount")).to_have_text("6")
        expect(page.locator("#total")).to_have_text("128")
        page.get_by_role("button", name="Approve: Reply to Maya and book Saturday's tour", exact=True).click()
        expect(page.locator("#decisionCount")).to_have_text("5")
        expect(page.locator("#total")).to_have_text("129")
        expect(page.locator("#briefs")).to_contain_text("Maya's tour reply approved")
        page.get_by_role("button", name="Undo", exact=True).click()
        expect(page.locator("#decisionCount")).to_have_text("6")
        page.get_by_role("button", name="Review: Dispatch plumber for a $640 repair", exact=True).click()
        expect(page.locator("#detailDialog")).to_be_visible()
        expect(page.locator("#decisionCount")).to_have_text("6")
        page.get_by_role("button", name="Cancel", exact=True).click()
        expect(page.locator("#detailDialog")).not_to_be_visible()
        page.keyboard.press("Control+k")
        query = page.locator("#query")
        expect(query).to_be_focused()
        query.fill("how many repairs")
        expect(page.locator("#answerText")).to_contain_text("1 pending repair decision")
        query.fill("zzz")
        expect(page.locator("#results")).to_contain_text("No results")
        query.press("ArrowDown")
        expect(query).to_be_focused()
        query.fill("Maya")
        query.press("Enter")
        expect(page.locator("#detailDialog")).to_be_visible()
        page.keyboard.press("Escape")
        page.locator("#notifyOpen").click()
        page.get_by_role("button", name="Unread · 3", exact=True).click()
        page.locator("#mark").click()
        expect(page.locator("#notices")).to_contain_text("No notifications")
        expect(page.locator("#unreadDot")).not_to_be_visible()
        page.keyboard.press("Escape")
        for width, height in [(1440,900),(1024,768),(820,1180),(600,900),(390,844),(320,640)]:
            page.set_viewport_size({"width":width,"height":height})
            assert page.evaluate("document.documentElement.scrollWidth <= window.innerWidth"), f"Overflow at {width}px"
            expect(page.locator("#searchOpen")).to_be_visible()
        page.locator("#menu").click()
        expect(page.locator("#sidebar")).to_be_visible()
        assert page.locator("#main").evaluate("(el) => el.inert")
        page.keyboard.press("Escape")
        expect(page.locator("#sidebar")).not_to_be_visible()
        expect(page.locator("#menu")).to_be_focused()
        assert not errors, errors
        browser.close()
        print("Browser checks passed: approvals, undo, review, search, notifications, six viewport sizes, mobile focus, console.")

if __name__ == "__main__":
    run()
