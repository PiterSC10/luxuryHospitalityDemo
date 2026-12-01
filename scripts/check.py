"""Compueba la demo compilada con Chromium y guarda capturas reales."""
import contextlib
import functools
import http.server
import json
import os
from pathlib import Path
import threading
import time

from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=root / "dist")
server = http.server.ThreadingHTTPServer(("127.0.0.1", 8765), handler)
threading.Thread(target=server.serve_forever, daemon=True).start()
base = "http://127.0.0.1:8765"
shots = root / "captures"
shots.mkdir(exist_ok=True)
log = []

with sync_playwright() as playwright:
    browser = playwright.chromium.launch(
        executable_path=os.environ.get("MAISON_CHROME"),
        args=["--no-sandbox", "--disable-dev-shm-usage"],
    )
    try:
        page = browser.new_page(viewport={"width": 1440, "height": 900}, device_scale_factor=1)
        page.set_default_timeout(6500)
        errors = []
        page.on("pageerror", lambda error: errors.append(str(error)))
        page.on("console", lambda message: errors.append(message.text) if message.type == "error" else None)
        page.on("dialog", lambda dialog: dialog.accept())
        page.goto(base)
        page.wait_for_function("() => document.querySelector('video')?.currentTime > 0.1")
        print("Video escritorio", page.locator("video").evaluate("v=>[v.duration,v.videoWidth,v.videoHeight]"))
        page.wait_for_timeout(1000)
        page.screenshot(path=shots / "MAISON-escritorio.jpg", type="jpeg", quality=90)
        page.locator("[data-action=video]").click()
        assert page.locator("video").evaluate("v=>v.paused")
        page.locator("[data-action=video]").click()
        page.wait_for_function("!document.querySelector('video').paused")
        page.locator("[data-action=menu]").click()
        assert page.get_by_role("dialog").is_visible()
        page.keyboard.press("Escape")
        page.goto(base + "/villas/")
        assert page.locator("#results .card").count() == 12
        page.locator("[name=zone]").select_option("Ibiza")
        assert page.locator("#results .card").count() == 2
        page.locator("[data-save=villa-1]").click()
        page.goto(base + "/favoritos/")
        assert page.get_by_text("Casa Salvia", exact=True).is_visible()
        page.reload()
        assert page.get_by_text("Casa Salvia", exact=True).is_visible()
        page.goto(base + "/villas/villa-1/")
        page.locator("[data-photo=interior]").click()
        assert page.locator("#photo-large").get_attribute("src").endswith("interior.webp")
        page.locator("[name=arrival]").fill("2027-01-08")
        assert page.locator("[data-request]").evaluate("f=>f.checkValidity()")
        page.get_by_role("button", name="Simular solicitud").click()
        assert "No se ha enviado" in page.locator("[role=status]").inner_text()
        page.goto(base + "/yates/")
        assert page.locator("#results .card").count() == 12
        page.locator("[name=type]").select_option("4")
        assert page.locator("#results .card").count() == 4
        page.locator("[data-action=language]").click()
        assert page.locator("h1").inner_text() == "Yachts"
        page.reload()
        assert page.locator("h1").inner_text() == "Yachts"
        page.locator("[data-action=assistant]").click()
        page.get_by_role("button", name="Show demo suggestions").click()
        assert page.locator("#assistant-result .card").count() == 3
        page.goto(base + "/admin/")
        page.get_by_role("button", name="New listing").click()
        page.locator("#editor [name=name]").fill("Casa QA")
        page.get_by_role("button", name="Save listing").click()
        assert page.get_by_text("Casa QA").is_visible()
        page.reload()
        assert page.get_by_text("Casa QA").is_visible()
        page.goto(base + "/villas/")
        page.get_by_text("Casa QA", exact=True).click()
        assert page.locator("h1").inner_text() == "Casa QA"
        page.goto(base + "/admin/")
        page.get_by_role("button", name="Restore demo").click()
        assert page.get_by_text("Casa QA").count() == 0
        page.goto(base + "/destinos/")
        page.locator("[data-zone=Ibiza]").click()
        assert page.locator("#map-results .card").count() == 4
        page.route("https://tile.openstreetmap.org/**", lambda route: route.fulfill(
            status=200, content_type="image/webp", path=root / "dist/media/poster-mobile.webp"
        ))
        page.locator("[data-action=live-map]").click()
        page.locator(".leaflet-interactive").first.wait_for()
        assert page.locator(".leaflet-interactive").count() == 6
        page.locator("[data-action=list-map]").click()
        assert page.locator("#map-results .card").count() == 24
        page.unroute("https://tile.openstreetmap.org/**")
        page.goto(base + "/jets/")
        page.locator("[name=origin]").fill("AGP")
        page.locator("[name=destination]").fill("IBZ")
        page.locator("[name=arrival]").fill("2027-01-08")
        page.get_by_role("button", name="Simulate enquiry").click()
        assert "No enquiry has been sent" in page.locator("[role=status]").inner_text()
        for path in sorted((root / "dist").rglob("index.html")):
            route = "/" + path.parent.relative_to(root / "dist").as_posix().strip("./") + "/"
            if route == "//":
                route = "/"
            response = page.goto(base + route)
            assert response.status == 200 and page.locator("h1").count() == 1, route
        page.goto(base + "/404.html")
        assert page.locator("h1").inner_text() == "This page is unavailable."
        assert not errors, errors
        print("Rutas, navegación, catálogos, filtros, favoritos, galería, solicitud, idiomas, concierge, administración y selección de zona: OK. Sin errores de consola en el recorrido.")
        phone = browser.new_page(viewport={"width": 390, "height": 844}, is_mobile=True, has_touch=True, device_scale_factor=1)
        phone.goto(base)
        phone.wait_for_function("() => document.querySelector('video')?.currentTime > 0.1")
        print("Video móvil", phone.locator("video").evaluate("v=>[v.duration,v.videoWidth,v.videoHeight]"))
        phone.wait_for_timeout(1000)
        phone.screenshot(path=shots / "MAISON-movil.jpg", type="jpeg", quality=90)
        for route in ["/", "/villas/", "/villas/villa-1/", "/admin/", "/destinos/", "/contacto/"]:
            phone.goto(base + route)
            assert phone.evaluate("document.documentElement.scrollWidth <= innerWidth"), route
        phone.emulate_media(reduced_motion="reduce")
        phone.goto(base)
        assert phone.locator("video").evaluate("v=>v.paused")
        print("Móvil 390 × 844: sin desbordamiento en seis páginas y vídeo pausado con movimiento reducido.")
    finally:
        browser.close()
        server.shutdown()
