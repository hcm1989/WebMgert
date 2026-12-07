# AGENTS: How to be productive in this repository

Checklist (what I'll cover)
- Quick architecture summary and "why"
- How to build/run/debug (commands & launch profiles)
- Key code patterns & examples to follow
- Static assets & view conventions
- Integration points and potential pitfalls discovered

1) Big-picture architecture
- This is a small ASP.NET Core MVC web application (TargetFramework: net7.0).
- Entry point: `Program.cs` (minimal hosting). The app registers MVC with `AddControllersWithViews()` and routes with `MapControllerRoute` (default: `{controller=Home}/{action=Index}/{id?}`).
- Controllers live in `Controllers/` (example: `HomeController.cs`); views are Razor files under `Views/<Controller>/`.
- Static files (css/js/images/vendor libs) live in `wwwroot/` and are served via `app.UseStaticFiles()`.
- No database or external HTTP APIs are present in source — the app is primarily a static/Razor site with server-side views.

Why this structure
- Conventional ASP.NET Core MVC layout: controllers return Views and Razor files render UI. This keeps server-side routing + view rendering simple and avoids SPA complexity.

2) Build / run / debug workflows (concrete commands)
- Build: `dotnet build D:\JetBrains\RiderProjects\WebMgert\WebMgert\WebMgert.csproj`
- Run (default): `dotnet run --project D:\JetBrains\RiderProjects\WebMgert\WebMgert\WebMgert.csproj`
- Run with a specific launch profile (uses `Properties/launchSettings.json`):
  - Example (https profile):
    dotnet run --project D:\JetBrains\RiderProjects\WebMgert\WebMgert\WebMgert.csproj --launch-profile "https"
- Fast iteration with file-watch: `dotnet watch run --project <path>` (recommended during view/controller edits)
- Publish for production: `dotnet publish -c Release -o ./publish --project <path>`

IDE/debugging
- The repo has `Properties/launchSettings.json` with `http`, `https` and `IIS Express` profiles. Use Rider/VS run configurations or `--launch-profile` to match local ports.

3) Project-specific conventions & patterns (use these examples)
- Controller -> View mapping: controller action that returns `View()` expects a Razor file at `Views/<Controller>/<Action>.cshtml`. Example: `HomeController.Pimenteiro()` => `Views/Home/Pimenteiro.cshtml`.
- Link generation: code uses tag helpers in views. Example from `Views/Shared/_Layout.cshtml`:
  - `<a class="nav-link" asp-controller="Home" asp-action="Empresa">Empresa</a>`
  - When adding navigation, prefer tag helpers (they respect routing and will auto-generate URLs).
- Static assets referencing:
  - Use root-relative paths or `~/` in Razor pages. Examples: `<img src="/images/Logo_MGERT512x512_1.png" />` and `<link href="~/css/site.css" asp-append-version="true" />`.
  - `asp-append-version` is used for cache-busting on static files.
- Logging: controllers receive an `ILogger<T>` via DI (see `HomeController(ILogger<HomeController> logger)`). Use that for server-side diagnostics.

4) Key files & directories to inspect when making changes
- `Program.cs` — global middleware and routing
- `Controllers/` — add/modify server endpoints
- `Views/Shared/_Layout.cshtml` — site chrome, global scripts/styles
- `Views/Home/Index.cshtml` — the main page; demonstrates large UI sections and use of `asp-controller`/`asp-action`
- `wwwroot/` — static assets (css/js/lib/images)
- `Properties/launchSettings.json` — local run ports and environment profiles
- `WebMgert.csproj` — NuGet packages; currently includes `Swashbuckle` (present but not wired up) and `Microsoft.AspNetCore.OpenApi`.

5) Integration points & external dependencies
- Vendor JS/CSS: `wwwroot/lib/` contains Bootstrap and jQuery. These are loaded in `_Layout.cshtml`.
- OpenAPI / Swashbuckle packages are referenced in `WebMgert.csproj` but Program.cs does not add Swagger middleware — if you need API docs enable `app.UseSwagger()` and `app.UseSwaggerUI()`.
- No database or external service connection strings found in `appsettings.json`.

6) Observed pitfalls & things an agent should watch for
- Filenames with spaces: `wwwroot/images` contains files with spaces and odd spacing (e.g. `electrical painel_certification.png`, `gutter_din _cutting.png`). Views sometimes use percent-encoded names (`electrical%20painel_certification.png`) and sometimes not — double-check filenames and prefer URL-encoded or normalized filenames to avoid broken links.
- Developer exception page: `Program.cs` only sets `UseExceptionHandler("/Home/Error")` in production. There is no explicit `UseDeveloperExceptionPage()` call for development — expect default behavior from the host, but if you need detailed dev errors add `app.UseDeveloperExceptionPage()` when `IsDevelopment()`.
- Razor runtime compilation is not configured. For instant Razor edit experience in dev you may want to add `Microsoft.AspNetCore.Mvc.Razor.RuntimeCompilation` and enable it in `AddControllersWithViews()`.
- Swagger packages are present but unused. If you wire up APIs, ensure middleware is added and Swagger configuration lives in `Program.cs`.

7) How to add a new page (step-by-step example)
- Add action to `Controllers/HomeController.cs`:
  public IActionResult NewPage() { return View(); }
- Create view file at `Views/Home/NewPage.cshtml`.
- Add navigation link in `Views/Shared/_Layout.cshtml` using tag helpers:
  `<a class="nav-link" asp-controller="Home" asp-action="NewPage">New Page</a>`
- Run `dotnet watch run --project <path>` and open the URL generated by the launch profile.

8) Quick search hints for agents
- Views: `Views/**.cshtml`
- Controller actions: search `IActionResult` or `: Controller` in `Controllers/`
- Static assets: `wwwroot/` (images sometimes URL-encoded)

9) Notes for PRs & edits
- Keep Razor and static asset changes minimal and test via `dotnet watch run`.
- When changing global behavior (middleware, swagger, exception pages), update `Program.cs` and mention the reasoning in PR description.

If you need tailored follow-ups I can:
- Add a short VS/Rider run recipe (breakpoints, attach to process)
- Create a small troubleshooting checklist for common broken-image / routing issues

---
Generated from repository inspection: `Program.cs`, `Controllers/HomeController.cs`, `Views/Shared/_Layout.cshtml`, `Views/Home/Index.cshtml`, `Properties/launchSettings.json`, `WebMgert.csproj`, `Models/ErrorViewModel.cs`, `wwwroot/` content (not fully listed).
