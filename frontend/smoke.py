"""Run against Vite and a disposable API seeded with flask seed."""
from playwright.sync_api import sync_playwright

base = "http://127.0.0.1:5173"
with sync_playwright() as driver:
    browser = driver.chromium.launch(channel="chrome")
    page = browser.new_page()
    page.set_default_timeout(15000)
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.goto(base + "/register")
    page.fill("[name=full_name]", "Ada Tester")
    page.fill("[name=email]", "ada@example.org")
    page.fill("[name=password]", "example-password")
    page.fill("[name=confirmPassword]", "example-password")
    page.click("button[type=submit]")
    page.wait_for_url(base + "/login")
    page.fill("[name=email]", "ada@example.org")
    page.fill("[name=password]", "example-password")
    page.click("button[type=submit]")
    page.get_by_text("Welcome, Ada", exact=True).wait_for()
    for width in (390, 1440):
        page.set_viewport_size({"width": width, "height": 850})
        for path in ("dashboard", "problems", "problems/1", "contest", "ai", "interview", "resume", "profile"):
            print(width, path, flush=True)
            page.goto(base + "/" + path, wait_until="domcontentloaded")
            page.locator("main h1").first.wait_for()
            if path == "problems":
                page.get_by_text("Add two integers", exact=True).first.wait_for()
            if path == "dashboard":
                assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
            assert not errors, errors
    page.get_by_text("Sign out", exact=True).click()
    page.wait_for_url(base + "/login")
    browser.close()
