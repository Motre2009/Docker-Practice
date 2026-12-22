using System.Runtime.InteropServices;

var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

app.MapGet("/", () => "Hello from MyApp");

app.MapGet("/health", () => Results.Json(new { status = "ok" }));

app.MapGet("/info", () => Results.Json(new
{
    app = "MyApp",
    framework = RuntimeInformation.FrameworkDescription,
    os = RuntimeInformation.OSDescription
}));

app.Run();
