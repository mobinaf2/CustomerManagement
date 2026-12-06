
using System.Web.Mvc;

namespace CustomerManagement.Controllers
{
    public class HomeController : Controller
    {
        public ActionResult Index()
        {
            return View("~/Views/Customer/Index.cshtml");
        }
    }
}
