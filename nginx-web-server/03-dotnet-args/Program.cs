var verbose = false;
var values = new List<string>();

foreach (var arg in args)
{
    if (arg == "--verbose")
    {
        verbose = true;
    }
    else
    {
        values.Add(arg);
    }
}

var appName = Environment.GetEnvironmentVariable("APP_NAME") ?? "(not set)";
Console.WriteLine($"APP_NAME={appName}");

if (verbose)
{
    Console.WriteLine("[verbose] Verbose mode is on.");
}

if (values.Count == 0)
{
    Console.WriteLine("No arguments provided!");
    return;
}

Console.WriteLine($"Received {values.Count} arguments:");
for (int i = 0; i < values.Count; i++)
{
    Console.WriteLine($"  [{i}]: {values[i]}");
}
