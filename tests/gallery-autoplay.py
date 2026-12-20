"""Run with python3 tests/gallery-autoplay.py against the local preview."""
import asyncio
from playwright.async_api import async_playwright, expect

async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        page = await browser.new_page(viewport={"width": 1280, "height": 1800})
        page.on("pageerror", lambda error: print("PAGEERROR:", error))
        try:
            await page.clock.install()
            await page.goto("http://localhost:8080/gallery", wait_until="domcontentloaded")
            region = page.get_by_role("region", name="Creator Hub images", exact=True)
            await expect(region.get_by_role("button", name="Go to slide 1", exact=True)).to_be_visible()
            await expect(page.get_by_role("button", name=__import__('re').compile(r"(?:Pause|Play).*slideshow"))).to_have_count(0)
            titles = ["Creator Hub", "Voyager - AI Travel Assistant", "Data Visualization", "GSN Marketplace - A white label e-com for clients", "Product Evolution"]
            await page.mouse.move(0, 0)
            # Hovering and leaving must not start automatic playback.
            await region.hover()
            await page.mouse.move(0, 0)
            before = []
            for title in titles:
                carousel = page.get_by_role("region", name=f"{title} images", exact=True)
                before.append(await carousel.get_by_role("button", name="Go to slide", exact=False).evaluate_all("els => els.findIndex(el => el.classList.contains('w-4'))"))
            await page.clock.run_for(10000)
            for title, previous in zip(titles, before):
                carousel = page.get_by_role("region", name=f"{title} images", exact=True)
                await expect(carousel.get_by_role("button", name=f"Go to slide {previous + 1}", exact=True)).to_have_class(__import__('re').compile(r"\bw-4\b"))
            print("PASS: all five multi-image carousels stay still for ten seconds")
            await region.get_by_role("button", name="Go to slide 2", exact=True).click()
            await expect(region.get_by_role("button", name="Go to slide 2", exact=True)).to_have_class(__import__('re').compile(r"\bw-4\b"))
            paused = await region.get_by_role("button", name="Go to slide", exact=False).evaluate_all("els => els.findIndex(el => el.classList.contains('w-4'))")
            await page.mouse.move(0, 0)
            await page.clock.run_for(4000)
            await expect(region.get_by_role("button", name=f"Go to slide {paused + 1}", exact=True)).to_have_class(__import__('re').compile(r"\bw-4\b"))
            print("PASS: manual slide selection works without starting automatic playback")
            await page.emulate_media(reduced_motion="reduce")
            await page.reload(wait_until="domcontentloaded")
            await expect(region.get_by_role("button", name="Go to slide 1", exact=True)).to_be_visible()
            await page.clock.run_for(4000)
            await expect(region.get_by_role("button", name="Go to slide 1", exact=True)).to_have_class(__import__('re').compile(r"\bw-4\b"))
            print("PASS: reduced motion disables automatic start")
            await page.screenshot(path="/tmp/browser/gallery-autoplay/gallery.png")
        except Exception:
            print(await page.locator("body").aria_snapshot())
            raise
        finally:
            await browser.close()

asyncio.run(main())
