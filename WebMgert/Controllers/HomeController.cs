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
 
    
    public IActionResult Pimenteiro()
    {
        return View();
    }
    
    public IActionResult Empresa()
    {
        return RedirectToAction(nameof(Index));
    }
    
    public IActionResult Marca()
    {
        return RedirectToAction(nameof(Index));
    }

    public IActionResult Privacy()
    {
        return View();
    }

    public IActionResult Certificados()
    {
        return View();
    }
    

    [ResponseCache(Duration = 0, Location = ResponseCacheLocation.None, NoStore = true)]
    public IActionResult Error()
    {
        return View(new ErrorViewModel { RequestId = Activity.Current?.Id ?? HttpContext.TraceIdentifier });
    }
}