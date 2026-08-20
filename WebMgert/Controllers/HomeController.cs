using System.Diagnostics;
using Microsoft.AspNetCore.Mvc;
using WebMgert.Models;

namespace WebMgert.Controllers;

public class HomeController : Controller
{
    private readonly ILogger<HomeController> _logger;

    public HomeController(ILogger<HomeController> logger)
    {
        _logger = logger;
    }

    public IActionResult Index()
    {
        return View();
    }
    
    public IActionResult Mt()
    {
        return View();
    }
    
    public IActionResult Qgbt()
    {
        return View();
    }
    
    public IActionResult Avac()
    {
        return View();
    }
    
    public IActionResult Automacao()
    {
        return View();
    }
    
    public IActionResult Residenciais()
    {
        return View();
    }
    
    public IActionResult Pimenteiro()
    {
        return View();
    }
    
    public IActionResult Empresa()
    {
        return View();
    }
    
    
    public IActionResult Marca()
    {
        return View();
    }
    public IActionResult Privacy()
    {
        return View();
    }
    

    [ResponseCache(Duration = 0, Location = ResponseCacheLocation.None, NoStore = true)]
    public IActionResult Error()
    {
        return View(new ErrorViewModel { RequestId = Activity.Current?.Id ?? HttpContext.TraceIdentifier });
    }
}