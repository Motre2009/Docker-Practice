using Microsoft.AspNetCore.Mvc;

namespace HotReloadApp.Controllers;

[ApiController]
[Route("[controller]")]
public class ValuesController : ControllerBase
{
    [HttpGet]
    public string Get()
    {
        return "v2";
    }
}
